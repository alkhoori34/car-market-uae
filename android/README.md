# CarsUAE Android app (Google Play, TWA)

Built with Bubblewrap from `twa-manifest.json` (package `net.carsuae.app`).
The upload keystore `carsuae-upload.keystore` and its password are NOT in
this public repo; the owner keeps them. To ship an update: bump
`appVersionCode`/`appVersionName`, put the keystore next to this file, run
`bubblewrap update` then `bubblewrap build` (in a cloud session Maven Central
answers 429: replace `jcenter()` in the generated build.gradle with
`maven { url "https://maven-central.storage-download.googleapis.com/maven2/" }`).
Upload key SHA-256: B7:48:9B:73:CB:B1:7E:82:DC:9D:96:9E:B8:68:08:8A:63:22:8C:8A:86:56:A4:20:FD:50:B9:17:9B:FC:65:BD
