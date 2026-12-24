//! Contenitore dell'interfaccia per iOS, Android, macOS e Windows.
//! La web view apre l'interfaccia inclusa nel pacchetto; i dati arrivano dal servizio del locale via HTTPS.

use std::io::Write;

use tauri::AppHandle;
use tauri_plugin_dialog::DialogExt;
use tauri_plugin_fs::{FsExt, OpenOptions};
use tauri_plugin_opener::OpenerExt;

/// Chiede dove salvare un file e lo scrive. `false` se la scelta viene annullata.
/// Il contenuto arriva in base 64: testi, immagini e PDF passano allo stesso modo su ogni sistema.
#[tauri::command]
async fn save_file(app: AppHandle, name: String, contents: String) -> Result<bool, String> {
    let contents = decoded(&contents).ok_or("File non leggibile")?;
    let written = tauri::async_runtime::spawn_blocking(move || -> Result<bool, String> {
        let name = file_name(&name);
        let Some(path) = app.dialog().file().set_file_name(name).blocking_save_file() else {
            return Ok(false);
        };
        let mut options = OpenOptions::new();
        options.write(true).create(true).truncate(true);
        let mut file = app.fs().open(path, options).map_err(|e| e.to_string())?;
        file.write_all(&contents).map_err(|e| e.to_string())?;
        file.flush().map_err(|e| e.to_string())?;
        Ok(true)
    });
    written.await.map_err(|e| e.to_string())?
}

/// Legge la base 64. `None` se c'è un carattere che non le appartiene.
fn decoded(text: &str) -> Option<Vec<u8>> {
    let text = text.trim_end_matches('=');
    let mut bytes = Vec::with_capacity(text.len() * 3 / 4);
    let mut held = 0u32;
    let mut bits = 0;
    for letter in text.bytes() {
        let value = match letter {
            b'A'..=b'Z' => letter - b'A',
            b'a'..=b'z' => letter - b'a' + 26,
            b'0'..=b'9' => letter - b'0' + 52,
            b'+' => 62,
            b'/' => 63,
            _ => return None,
        };
        held = (held << 6) | u32::from(value);
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            bytes.push((held >> bits) as u8);
            held &= (1 << bits) - 1;
        }
    }
    Some(bytes)
}

/// Il nome proposto non contiene mai un percorso né caratteri vietati da Windows.
fn file_name(name: &str) -> String {
    let clean: String = name
        .chars()
        .map(|c| if c.is_control() || "\\/:*?\"<>|".contains(c) { '-' } else { c })
        .collect();
    let clean = clean.trim_matches([' ', '.']);
    if clean.is_empty() {
        "esportazione".into()
    } else {
        clean.into()
    }
}

/// Apre un collegamento con il programma del dispositivo: siti, email e telefonate, nient'altro.
#[tauri::command]
fn open_outside(app: AppHandle, url: String) -> Result<(), String> {
    let parsed = tauri::Url::parse(&url).map_err(|e| e.to_string())?;
    if !matches!(parsed.scheme(), "https" | "http" | "mailto" | "tel") {
        return Err("Collegamento non ammesso".into());
    }
    app.opener().open_url(parsed.as_str(), None::<&str>).map_err(|e| e.to_string())
}

/// La barra dei menu del Mac in italiano, con i soli comandi che servono qui.
#[cfg(target_os = "macos")]
fn menu(app: &AppHandle) -> tauri::Result<tauri::menu::Menu<tauri::Wry>> {
    use tauri::menu::{AboutMetadata, MenuBuilder, SubmenuBuilder, WINDOW_SUBMENU_ID};
    let info = app.package_info();
    let name = &info.name;
    let about = AboutMetadata {
        name: Some(name.clone()),
        version: Some(info.version.to_string()),
        ..Default::default()
    };
    let own = SubmenuBuilder::new(app, name)
        .about_with_text(format!("Informazioni su {name}"), Some(about))
        .separator()
        .services_with_text("Servizi")
        .separator()
        .hide_with_text(format!("Nascondi {name}"))
        .hide_others_with_text("Nascondi altre")
        .show_all_with_text("Mostra tutte")
        .separator()
        .quit_with_text(format!("Esci da {name}"))
        .build()?;
    let edit = SubmenuBuilder::new(app, "Modifica")
        .undo_with_text("Annulla")
        .redo_with_text("Ripristina")
        .separator()
        .cut_with_text("Taglia")
        .copy_with_text("Copia")
        .paste_with_text("Incolla")
        .select_all_with_text("Seleziona tutto")
        .build()?;
    let window = SubmenuBuilder::with_id(app, WINDOW_SUBMENU_ID, "Finestra")
        .minimize_with_text("Contrai")
        .maximize_with_text("Ridimensiona")
        .fullscreen_with_text("A tutto schermo")
        .separator()
        .close_window_with_text("Chiudi")
        .build()?;
    MenuBuilder::new(app).items(&[&own, &edit, &window]).build()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default();
    #[cfg(desktop)]
    let builder = {
        use tauri::Manager;
        // Riaprire l'app riporta davanti la finestra già aperta: un solo varco per computer.
        builder
            .plugin(tauri_plugin_single_instance::init(|app, _, _| {
                if let Some(window) = app.get_webview_window("main") {
                    let _ = window.unminimize();
                    let _ = window.show();
                    let _ = window.set_focus();
                }
            }))
            .plugin(tauri_plugin_window_state::Builder::default().build())
    };
    #[cfg(target_os = "macos")]
    let builder = builder.menu(menu);
    builder
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![save_file, open_outside])
        .run(tauri::generate_context!())
        .expect("avvio di Omni Nightlife non riuscito");
}

#[cfg(test)]
mod tests {
    use super::{decoded, file_name};

    #[test]
    fn il_nome_proposto_non_esce_dalla_cartella() {
        assert_eq!(file_name("liste-2027-01-16.csv"), "liste-2027-01-16.csv");
        assert_eq!(file_name("../../avvio.cmd"), "-..-avvio.cmd");
        assert_eq!(file_name("C:\\nota?.csv"), "C--nota-.csv");
        assert_eq!(file_name(" .. "), "esportazione");
    }

    #[test]
    fn il_file_arriva_intero() {
        assert_eq!(decoded(""), Some(vec![]));
        assert_eq!(decoded("TA=="), Some(b"L".to_vec()));
        assert_eq!(decoded("THU="), Some(b"Lu".to_vec()));
        assert_eq!(decoded("THVuYQ=="), Some(b"Luna".to_vec()));
        assert_eq!(decoded("iVBORw0KGgr/+w=="), Some(vec![137, 80, 78, 71, 13, 10, 26, 10, 255, 251]));
        assert_eq!(decoded("TH%u"), None);
    }
}
