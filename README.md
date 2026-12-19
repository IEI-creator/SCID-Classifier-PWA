# SCID Diagnostic Classifier - PWA 3.2

Prototipo di ricerca basato su SCID Classifier 3.0 (PIDTC 2022). Il motore diagnostico, il registro e i dati esportati sono identici alla versione Android v3 originale. Sono stati adattati l'interfaccia mobile, il salvataggio dei file e il supporto offline.

## Pubblicazione su GitHub Pages

Per non modificare il repository Android privato, usare un repository separato SCID-Classifier-PWA, pubblico solo se si autorizza la pubblicazione del codice. GitHub Free permette Pages su repository pubblici. I siti Pages sono normalmente pubblici anche quando il repository sorgente e privato. Per un progetto riservato usare invece un sito istituzionale HTTPS autorizzato.

1. Estrarre lo ZIP. Caricare i file direttamente nella radice del nuovo repository, non lo ZIP e non una sottocartella: index.html, manifest.webmanifest, pwa.js, sw.js, icon-180.png, icon-192.png, icon-512.png. README.md e facoltativo. Non ci sono file o cartelle nascosti.
2. Commit changes sul branch main.
3. Settings > Pages > Build and deployment > Source: Deploy from a branch > main > /(root) > Save.
4. A pubblicazione riuscita, aprire il link del sito mostrato in Settings > Pages (esempio: https://iei-creator.github.io/SCID-Classifier-PWA/).
5. Non caricare archivi JSON, Excel o dati dei pazienti nel repository.

## Installazione su iPhone/iPad

Aprire il sito HTTPS in Safari. Condividi > Aggiungi alla schermata Home > Apri come app web (se presente) > Aggiungi. Aprire l'icona appena creata con rete attiva e verificare lo stato Offline disponibile. Provare a chiudere e riaprire l'app in modalita aereo. L'icona non richiede App Store o APK. Una semplice apertura di index.html da File non installa una PWA.

## Test con dati sintetici

- Caricare un caso dimostrativo, salvare, ripetere con gli altri tre casi.
- Attivare Includi casi sintetici nell'Excel cumulativo e usare Esporta archivio Excel.
- Usare Backup archivio; su iOS scegliere Salva su File se il menu di condivisione supporta quel formato, altrimenti provare il download.
- Controllare i quattro fogli del file Excel. Importare il backup JSON per verificare il recupero del registro.
- Solo per il test, attivare Conserva una copia nel browser e verificare che il registro sopravviva alla riapertura in modalita aereo.
- Il registro puo essere distinto tra Safari, app installata, Android e altri dispositivi: trasferire tramite JSON, non Excel. Il backup e indispensabile anche con persistenza attiva.

## Protezione e limiti

L'app non invia automaticamente dati clinici a un server; la cache offline contiene solo file statici. Le copie locali e i backup non sono cifrati dall'app. I dati sono pseudonimizzati. Usare esclusivamente dati sintetici finche non siano completate validazione clinica, verifica iOS reale e autorizzazioni di sicurezza. Non usare servizi cloud personali per dati sanitari. GitHub Pages puo registrare normali accessi al sito; non e un archivio clinico. Non pubblicare il codice se non autorizzato.

Verifiche effettuate: sintassi JavaScript, manifest e icone, equivalenza del motore originale, simulazione service worker. La policy del browser dell'ambiente di preparazione impedisce la navigazione locale: installazione, offline e condivisione nativa non sono stati testati end-to-end su Safari/iOS.

## Aggiornamenti

Sostituire i file del sito e incrementare BUILD in sw.js ad ogni modifica degli asset. Salvare un backup prima di chiudere tutte le finestre dell'app e riaprirla per attivare il nuovo service worker. Non cancellare i dati del sito senza un backup JSON.

Riferimento: Dvorak CC et al. J Allergy Clin Immunol. 2023;151:539-546. https://doi.org/10.1016/j.jaci.2022.10.022

## Versione PWA 3.1

- Intestazione: Distribuito attraverso IPINet–AIEOP (attribuzione richiesta dal responsabile del progetto, da confermare prima della pubblicazione istituzionale; nessun logo utilizzato).
- Pulsante di installazione con prompt nei browser compatibili e istruzioni negli altri, incluso iOS.
- QR code locale e condivisione del solo indirizzo pubblico.
- Stato offline e controllo aggiornamenti con avviso di nuova versione disponibile. Nessun ricaricamento forzato.
- Motore PIDTC, struttura dei dati, chiave di archiviazione e formato JSON 3 invariati. Salvare un backup prima di aggiornare.
- Caricare i nove file contenuti nello ZIP nella radice dello stesso repository. Sostituire quelli esistenti, aggiungere qr-scid.png. Non eliminare dati del sito.
- Licenza proposta: GPL-3.0. Non applicata automaticamente: scegliere il titolare del copyright e confermare la licenza prima di aggiungere LICENSE. Il marchio IPINet–AIEOP non è concesso in licenza dal software.

## Versione PWA 3.2

- Nuova icona con logo IPINet originale estratto dal PowerPoint fornito dal responsabile del progetto, fascia azzurra/arancione e simbolo della scheda clinica.
- Logo originale anche nell’intestazione; grafica applicativa da approvare per la distribuzione istituzionale. Il marchio non è incluso nella licenza del software.
- Caricare i dieci file nella radice del repository esistente, incluso il nuovo ipinet-logo.png. Nessuna modifica al motore PIDTC o al formato del registro e dei backup.
- Prima di aggiornare salvare un backup JSON; chiudere tutte le finestre, riaprire online e controllare PWA 3.2. iOS può mantenere la vecchia icona: se necessario rimuovere e ricreare l’app dalla schermata Home solo dopo avere verificato il backup.

 ##LICENCE
The SCID Diagnostic Classifier is distributed under the GNU Affero General Public License v3.0.

The IPINet and AIEOP names, logos and institutional identities are not covered by the software license. Their use requires authorization from the respective rights holders.

This software is a research prototype based on the PIDTC 2022 definitions and is not intended to replace specialist clinical judgment.
