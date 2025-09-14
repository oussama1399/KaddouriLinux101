// Animations JavaScript pour l'application
document.addEventListener('DOMContentLoaded', function() {
    // Navigation mobile toggle
    const navToggle = document.getElementById('nav-toggle');
    const navList = document.getElementById('nav-list');

    if (navToggle && navList) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navList.classList.toggle('active');
        });

        // Fermer le menu mobile lors du clic sur un lien
        const mobileNavLinks = navList.querySelectorAll('.nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navList.classList.remove('active');
            });
        });

        // Fermer le menu mobile lors du clic en dehors
        document.addEventListener('click', function(event) {
            if (!navToggle.contains(event.target) && !navList.contains(event.target)) {
                navToggle.classList.remove('active');
                navList.classList.remove('active');
            }
        });
    }

    // Navigation active state
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);
    updateActiveNavLink(); // Initial call

    // Theme switcher functionality
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    const themeText = themeToggle.querySelector('.theme-text');

    // Check for saved theme preference or default to dark mode
    const currentTheme = localStorage.getItem('theme') || 'dark';
    document.body.className = currentTheme === 'light' ? 'light-theme' : '';

    // Update toggle button based on current theme
    function updateThemeToggle() {
        if (document.body.classList.contains('light-theme')) {
            themeIcon.textContent = '☀️';
            themeText.textContent = 'Light';
        } else {
            themeIcon.textContent = '🌙';
            themeText.textContent = 'Dark';
        }
    }

    updateThemeToggle();

    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('light-theme');
        const theme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
        localStorage.setItem('theme', theme);
        updateThemeToggle();

        // Add smooth transition effect
        document.body.style.transition = 'background 0.5s ease, color 0.5s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 500);
    });

    // Scroll to top functionality
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    function toggleScrollToTop() {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', toggleScrollToTop);

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Modal functionality for detailed explanations
    const modalOverlay = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalContent = document.getElementById('modal-content');
    const modalClose = document.getElementById('modal-close');
    const modalPrev = document.getElementById('modal-prev');
    const modalNext = document.getElementById('modal-next');

    let currentCommandIndex = 0;
    let currentCommandList = [];

    // Detailed explanations for each command
    const commandExplanations = {
        'ls': {
            title: 'Commande ls - Lister le contenu des répertoires',
            content: `
                <h3>Description</h3>
                <p>La commande <code>ls</code> (list) permet d'afficher le contenu d'un répertoire. C'est l'une des commandes les plus utilisées en Linux.</p>

                <h3>Syntaxe de base</h3>
                <pre><code>ls [options] [répertoire]</code></pre>

                <h3>Options principales</h3>
                <ul>
                    <li><code>-l</code> : Format long (permissions, propriétaire, taille, date)</li>
                    <li><code>-a</code> : Afficher tous les fichiers (y compris les fichiers cachés)</li>
                    <li><code>-h</code> : Afficher les tailles en format humain (Ko, Mo, Go)</li>
                    <li><code>-t</code> : Trier par date de modification</li>
                    <li><code>-r</code> : Inverser l'ordre de tri</li>
                </ul>

                <h3>Exemples d'utilisation</h3>
                <div class="highlight">
                    <p><strong>ls -la</strong> : Affiche tous les fichiers avec détails</p>
                    <p><strong>ls -lh</strong> : Affiche les tailles en format lisible</p>
                    <p><strong>ls -lt</strong> : Affiche les fichiers triés par date</p>
                </div>

                <h3>Comprendre la sortie</h3>
                <p>Lorsque vous utilisez <code>ls -l</code>, la sortie contient :</p>
                <ul>
                    <li><strong>Permissions</strong> : drwxr-xr-x (type et droits d'accès)</li>
                    <li><strong>Liens</strong> : Nombre de liens physiques</li>
                    <li><strong>Propriétaire</strong> : Utilisateur propriétaire</li>
                    <li><strong>Groupe</strong> : Groupe propriétaire</li>
                    <li><strong>Taille</strong> : Taille du fichier en octets</li>
                    <li><strong>Date</strong> : Date de dernière modification</li>
                    <li><strong>Nom</strong> : Nom du fichier ou répertoire</li>
                </ul>

                <div class="warning">
                    <strong>💡 Conseil :</strong> Utilisez <code>ls -lah</code> pour une vue complète et lisible de tous les fichiers.
                </div>
            `
        },
        'cp': {
            title: 'Commande cp - Copier des fichiers et répertoires',
            content: `
                <h3>Description</h3>
                <p>La commande <code>cp</code> (copy) permet de copier des fichiers et des répertoires.</p>

                <h3>Syntaxe</h3>
                <pre><code>cp [options] source destination</code></pre>

                <h3>Options importantes</h3>
                <ul>
                    <li><code>-r</code> : Copie récursive (pour les répertoires)</li>
                    <li><code>-i</code> : Demande confirmation avant d'écraser</li>
                    <li><code>-v</code> : Mode verbeux (affiche les actions)</li>
                    <li><code>-p</code> : Préserve les permissions et dates</li>
                    <li><code>-u</code> : Copie seulement si plus récent</li>
                </ul>

                <h3>Exemples</h3>
                <div class="highlight">
                    <p><strong>cp fichier.txt backup/</strong> : Copie un fichier</p>
                    <p><strong>cp -r dossier/ destination/</strong> : Copie un répertoire</p>
                    <p><strong>cp -iv *.txt backup/</strong> : Copie avec confirmation</p>
                </div>

                <h3>Cas particuliers</h3>
                <ul>
                    <li>Copie dans le même répertoire : <code>cp fichier.txt copie_fichier.txt</code></li>
                    <li>Copie multiple : <code>cp *.txt backup/</code></li>
                    <li>Préservation complète : <code>cp -rp dossier/ destination/</code></li>
                </ul>

                <div class="warning">
                    <strong>⚠️ Attention :</strong> Sans l'option <code>-i</code>, cp écrase les fichiers existants sans confirmation.
                </div>
            `
        },
        'mv': {
            title: 'Commande mv - Déplacer ou renommer des fichiers',
            content: `
                <h3>Description</h3>
                <p>La commande <code>mv</code> (move) permet de déplacer des fichiers/répertoires ou de les renommer.</p>

                <h3>Syntaxe</h3>
                <pre><code>mv [options] source destination</code></pre>

                <h3>Options principales</h3>
                <ul>
                    <li><code>-i</code> : Demande confirmation avant d'écraser</li>
                    <li><code>-v</code> : Mode verbeux</li>
                    <li><code>-u</code> : Déplace seulement si plus récent</li>
                    <li><code>-n</code> : N'écrase pas les fichiers existants</li>
                </ul>

                <h3>Exemples d'utilisation</h3>
                <div class="highlight">
                    <p><strong>mv fichier.txt nouveau_nom.txt</strong> : Renomme un fichier</p>
                    <p><strong>mv fichier.txt /home/user/</strong> : Déplace un fichier</p>
                    <p><strong>mv -i *.txt backup/</strong> : Déplace avec confirmation</p>
                </div>

                <h3>Comprendre le comportement</h3>
                <ul>
                    <li><strong>Renommage</strong> : Même répertoire source et destination</li>
                    <li><strong>Déplacement</strong> : Répertoires source et destination différents</li>
                    <li><strong>Écrasement</strong> : Le fichier destination est remplacé</li>
                </ul>

                <div class="warning">
                    <strong>💡 Conseil :</strong> Utilisez toujours <code>-i</code> pour éviter les pertes accidentelles de données.
                </div>
            `
        },
        'rm': {
            title: 'Commande rm - Supprimer des fichiers et répertoires',
            content: `
                <h3>Description</h3>
                <p>La commande <code>rm</code> (remove) permet de supprimer des fichiers et des répertoires.</p>

                <h3>Syntaxe</h3>
                <pre><code>rm [options] fichier(s)</code></pre>

                <h3>Options critiques</h3>
                <ul>
                    <li><code>-r</code> : Suppression récursive (répertoires)</li>
                    <li><code>-f</code> : Force la suppression (sans confirmation)</li>
                    <li><code>-i</code> : Demande confirmation pour chaque fichier</li>
                    <li><code>-v</code> : Mode verbeux</li>
                </ul>

                <h3>Exemples</h3>
                <div class="highlight">
                    <p><strong>rm fichier.txt</strong> : Supprime un fichier</p>
                    <p><strong>rm -rf dossier/</strong> : Supprime un répertoire et son contenu</p>
                    <p><strong>rm -i *.txt</strong> : Supprime avec confirmation</p>
                </div>

                <h3>Règles importantes</h3>
                <ul>
                    <li>La suppression est <strong>irréversible</strong></li>
                    <li>Utilisez <code>-i</code> pour les débutants</li>
                    <li><code>rm -rf /</code> peut détruire votre système !</li>
                    <li>Les fichiers supprimés ne vont pas dans la corbeille</li>
                </ul>

                <div class="warning">
                    <strong>⚠️ DANGER :</strong> <code>rm -rf</code> est extrêmement puissant. Vérifiez toujours votre commande avant de l'exécuter !
                </div>
            `
        },
        'pwd': {
            title: 'Commande pwd - Afficher le répertoire de travail',
            content: `
                <h3>Description</h3>
                <p>La commande <code>pwd</code> (print working directory) affiche le chemin absolu du répertoire actuel.</p>

                <h3>Syntaxe</h3>
                <pre><code>pwd [options]</code></pre>

                <h3>Options</h3>
                <ul>
                    <li><code>-L</code> : Affiche le répertoire logique (avec liens symboliques)</li>
                    <li><code>-P</code> : Affiche le répertoire physique (résout les liens)</li>
                </ul>

                <h3>Exemples</h3>
                <div class="highlight">
                    <p><strong>pwd</strong> : Affiche le répertoire actuel</p>
                    <p><strong>pwd -P</strong> : Résout les liens symboliques</p>
                </div>

                <h3>Comprendre la sortie</h3>
                <p>La sortie montre le chemin complet depuis la racine :</p>
                <pre><code>/home/user/documents/projet</code></pre>

                <h3>Cas d'usage</h3>
                <ul>
                    <li>Vérifier où vous êtes dans l'arborescence</li>
                    <li>Utilisé dans les scripts pour connaître le répertoire</li>
                    <li>Déboguer les chemins dans les programmes</li>
                </ul>

                <div class="warning">
                    <strong>💡 Conseil :</strong> Utilisez <code>pwd</code> régulièrement pour vous orienter dans le système de fichiers.
                </div>
            `
        },
        'cat': {
            title: 'Commande cat - Afficher et concaténer des fichiers',
            content: `
                <h3>Description</h3>
                <p>La commande <code>cat</code> (concatenate) affiche le contenu des fichiers et peut les concaténer.</p>

                <h3>Syntaxe</h3>
                <pre><code>cat [options] [fichier(s)]</code></pre>

                <h3>Options utiles</h3>
                <ul>
                    <li><code>-n</code> : Numérote toutes les lignes</li>
                    <li><code>-b</code> : Numérote seulement les lignes non vides</li>
                    <li><code>-E</code> : Affiche $ à la fin de chaque ligne</li>
                    <li><code>-T</code> : Affiche ^I pour les tabulations</li>
                    <li><code>-s</code> : Regroupe les lignes vides</li>
                </ul>

                <h3>Exemples d'utilisation</h3>
                <div class="highlight">
                    <p><strong>cat fichier.txt</strong> : Affiche le contenu du fichier</p>
                    <p><strong>cat fichier1.txt fichier2.txt</strong> : Concatène deux fichiers</p>
                    <p><strong>cat -n script.sh</strong> : Affiche avec numéros de ligne</p>
                </div>

                <h3>Usages avancés</h3>
                <ul>
                    <li><strong>Création de fichiers</strong> : <code>cat > nouveau.txt</code></li>
                    <li><strong>Concaténation</strong> : <code>cat *.txt > tous.txt</code></li>
                    <li><strong>Affichage avec format</strong> : <code>cat -nET fichier</code></li>
                </ul>

                <h3>Création de fichiers avec cat</h3>
                <pre><code>$ cat > mon_fichier.txt
Ceci est le contenu de mon fichier.
Appuyez sur Ctrl+D pour terminer.</code></pre>

                <div class="warning">
                    <strong>💡 Conseil :</strong> Pour les gros fichiers, préférez <code>less</code> ou <code>more</code> à <code>cat</code>.
                </div>
            `
        },
        'mkdir': {
            title: 'Commande mkdir - Créer des répertoires',
            content: `
                <h3>Description</h3>
                <p>La commande <code>mkdir</code> (make directory) permet de créer de nouveaux répertoires.</p>

                <h3>Syntaxe</h3>
                <pre><code>mkdir [options] répertoire [répertoire...]</code></pre>

                <h3>Options</h3>
                <ul>
                    <li><code>-p</code> : Crée les répertoires parents si nécessaire</li>
                    <li><code>-v</code> : Mode verbeux</li>
                    <li><code>-m</code> : Définit les permissions</li>
                </ul>

                <h3>Exemples</h3>
                <div class="highlight">
                    <p><strong>mkdir nouveau_dossier</strong> : Crée un répertoire</p>
                    <p><strong>mkdir -p parent/enfant</strong> : Crée une arborescence</p>
                    <p><strong>mkdir -m 755 script</strong> : Crée avec permissions spécifiques</p>
                </div>
            `
        },
        'chmod': {
            title: 'Commande chmod - Modifier les permissions',
            content: `
                <h3>Description</h3>
                <p>La commande <code>chmod</code> (change mode) modifie les permissions d'accès aux fichiers.</p>

                <h3>Syntaxe</h3>
                <pre><code>chmod [options] permissions fichier</code></pre>

                <h3>Permissions symboliques</h3>
                <ul>
                    <li><code>u</code> : Propriétaire (user)</li>
                    <li><code>g</code> : Groupe (group)</li>
                    <li><code>o</code> : Autres (others)</li>
                    <li><code>a</code> : Tous (all)</li>
                    <li><code>+</code> : Ajouter</li>
                    <li><code>-</code> : Retirer</li>
                    <li><code>=</code> : Définir</li>
                </ul>

                <h3>Exemples</h3>
                <div class="highlight">
                    <p><strong>chmod +x script.sh</strong> : Rend exécutable</p>
                    <p><strong>chmod 755 fichier</strong> : Permissions rwxr-xr-x</p>
                    <p><strong>chmod u+w fichier</strong> : Ajoute écriture au propriétaire</p>
                </div>
            `
        },
        'ps': {
            title: 'Commande ps - Afficher les processus',
            content: `
                <h3>Description</h3>
                <p>La commande <code>ps</code> affiche des informations sur les processus en cours d'exécution.</p>

                <h3>Options courantes</h3>
                <ul>
                    <li><code>ps aux</code> : Tous les processus avec détails</li>
                    <li><code>ps -ef</code> : Format complet</li>
                    <li><code>ps -u user</code> : Processus d'un utilisateur</li>
                </ul>

                <h3>Colonnes principales</h3>
                <ul>
                    <li><strong>PID</strong> : Identifiant du processus</li>
                    <li><strong>%CPU</strong> : Utilisation CPU</li>
                    <li><strong>%MEM</strong> : Utilisation mémoire</li>
                    <li><strong>COMMAND</strong> : Nom de la commande</li>
                </ul>
            `
        },
        'top': {
            title: 'Commande top - Moniteur système en temps réel',
            content: `
                <h3>Description</h3>
                <p>La commande <code>top</code> affiche en temps réel les processus et l'utilisation des ressources système.</p>

                <h3>Raccourcis clavier</h3>
                <ul>
                    <li><code>q</code> : Quitter</li>
                    <li><code>k</code> : Tuer un processus</li>
                    <li><code>M</code> : Trier par mémoire</li>
                    <li><code>P</code> : Trier par CPU</li>
                    <li><code>h</code> : Aide</li>
                </ul>

                <h3>Informations affichées</h3>
                <ul>
                    <li>Charge système (load average)</li>
                    <li>Utilisation CPU et mémoire</li>
                    <li>Liste des processus actifs</li>
                    <li>Temps d'activité du système</li>
                </ul>
            `
        },
        'df': {
            title: 'Commande df - Espace disque disponible',
            content: `
                <h3>Description</h3>
                <p>La commande <code>df</code> (disk free) affiche l'utilisation de l'espace disque des systèmes de fichiers.</p>

                <h3>Options utiles</h3>
                <ul>
                    <li><code>-h</code> : Format humain (Go, Mo)</li>
                    <li><code>-T</code> : Type de système de fichiers</li>
                    <li><code>-i</code> : Inodes au lieu des blocs</li>
                </ul>

                <h3>Colonnes</h3>
                <ul>
                    <li><strong>Filesystem</strong> : Nom du système de fichiers</li>
                    <li><strong>Size</strong> : Taille totale</li>
                    <li><strong>Used</strong> : Espace utilisé</li>
                    <li><strong>Avail</strong> : Espace disponible</li>
                    <li><strong>Use%</strong> : Pourcentage utilisé</li>
                </ul>
            `
        },
        'du': {
            title: 'Commande du - Taille des fichiers et répertoires',
            content: `
                <h3>Description</h3>
                <p>La commande <code>du</code> (disk usage) affiche l'utilisation de l'espace disque par fichiers et répertoires.</p>

                <h3>Options importantes</h3>
                <ul>
                    <li><code>-h</code> : Format humain</li>
                    <li><code>-s</code> : Résumé (taille totale seulement)</li>
                    <li><code>-a</code> : Inclure tous les fichiers</li>
                    <li><code>--max-depth=N</code> : Limiter la profondeur</li>
                </ul>

                <h3>Exemples</h3>
                <div class="highlight">
                    <p><strong>du -sh *</strong> : Taille de chaque élément du répertoire</p>
                    <p><strong>du -h --max-depth=1</strong> : Taille des sous-répertoires</p>
                </div>
            `
        },
        'find': {
            title: 'Commande find - Recherche de fichiers avancée',
            content: `
                <h3>Description</h3>
                <p>La commande <code>find</code> effectue des recherches avancées de fichiers selon divers critères.</p>

                <h3>Syntaxe de base</h3>
                <pre><code>find chemin critères actions</code></pre>

                <h3>Critères courants</h3>
                <ul>
                    <li><code>-name "pattern"</code> : Par nom</li>
                    <li><code>-type f/d</code> : Type fichier/répertoire</li>
                    <li><code>-size +100M</code> : Par taille</li>
                    <li><code>-mtime -7</code> : Modifiés il y a moins de 7 jours</li>
                </ul>

                <h3>Exemples</h3>
                <div class="highlight">
                    <p><strong>find . -name "*.txt"</strong> : Fichiers .txt</p>
                    <p><strong>find /home -type f -size +1G</strong> : Gros fichiers</p>
                    <p><strong>find . -mtime -1 -type f</strong> : Fichiers modifiés aujourd'hui</p>
                </div>
            `
        },
        'tar': {
            title: 'Commande tar - Archiver et compresser',
            content: `
                <h3>Description</h3>
                <p>La commande <code>tar</code> crée et extrait des archives, souvent combinée avec la compression.</p>

                <h3>Opérations principales</h3>
                <ul>
                    <li><code>-c</code> : Créer une archive</li>
                    <li><code>-x</code> : Extraire une archive</li>
                    <li><code>-t</code> : Lister le contenu</li>
                    <li><code>-v</code> : Mode verbeux</li>
                    <li><code>-f</code> : Spécifier le fichier</li>
                </ul>

                <h3>Compression</h3>
                <ul>
                    <li><code>-z</code> : gzip (.tar.gz)</li>
                    <li><code>-j</code> : bzip2 (.tar.bz2)</li>
                    <li><code>-J</code> : xz (.tar.xz)</li>
                </ul>

                <h3>Exemples</h3>
                <div class="highlight">
                    <p><strong>tar -czf archive.tar.gz dossier/</strong> : Créer archive compressée</p>
                    <p><strong>tar -xzf archive.tar.gz</strong> : Extraire archive</p>
                    <p><strong>tar -tzf archive.tar.gz</strong> : Lister contenu</p>
                </div>
            `
        },
        'ssh': {
            title: 'Commande ssh - Connexion sécurisée à distance',
            content: `
                <h3>Description</h3>
                <p>La commande <code>ssh</code> (secure shell) établit des connexions sécurisées vers des machines distantes.</p>

                <h3>Syntaxe de base</h3>
                <pre><code>ssh [options] utilisateur@hôte [commande]</code></pre>

                <h3>Options courantes</h3>
                <ul>
                    <li><code>-p port</code> : Spécifier le port</li>
                    <li><code>-i clé</code> : Utiliser une clé privée</li>
                    <li><code>-X</code> : Activer X11 forwarding</li>
                    <li><code>-v</code> : Mode verbeux (debug)</li>
                </ul>

                <h3>Exemples d'utilisation</h3>
                <div class="highlight">
                    <p><strong>ssh user@192.168.1.100</strong> : Connexion simple</p>
                    <p><strong>ssh -p 2222 user@server.com</strong> : Port personnalisé</p>
                    <p><strong>ssh user@server "ls -la"</strong> : Exécuter commande distante</p>
                </div>

                <h3>Configuration SSH</h3>
                <p>Fichier <code>~/.ssh/config</code> pour configurer les connexions :</p>
                <pre><code>Host serveur
    HostName 192.168.1.100
    User monuser
    Port 22
    IdentityFile ~/.ssh/id_rsa</code></pre>
            `
        },
        'wget': {
            title: 'Commande wget - Télécharger des fichiers',
            content: `
                <h3>Description</h3>
                <p>La commande <code>wget</code> télécharge des fichiers depuis le web ou des serveurs FTP.</p>

                <h3>Syntaxe</h3>
                <pre><code>wget [options] URL</code></pre>

                <h3>Options utiles</h3>
                <ul>
                    <li><code>-O fichier</code> : Enregistrer sous un nom spécifique</li>
                    <li><code>-P répertoire</code> : Télécharger dans un répertoire</li>
                    <li><code>-c</code> : Reprendre un téléchargement interrompu</li>
                    <li><code>-r</code> : Téléchargement récursif</li>
                    <li><code>--limit-rate=100k</code> : Limiter la vitesse</li>
                </ul>

                <h3>Exemples</h3>
                <div class="highlight">
                    <p><strong>wget https://example.com/file.zip</strong> : Téléchargement simple</p>
                    <p><strong>wget -O mon_fichier.zip URL</strong> : Téléchargement avec nom</p>
                    <p><strong>wget -c https://example.com/bigfile.iso</strong> : Reprise de téléchargement</p>
                </div>
            `
        },
        'systemctl': {
            title: 'Commande systemctl - Gestion des services système',
            content: `
                <h3>Description</h3>
                <p>La commande <code>systemctl</code> gère les services et unités systemd sur les systèmes Linux modernes.</p>

                <h3>Opérations principales</h3>
                <ul>
                    <li><code>start</code> : Démarrer un service</li>
                    <li><code>stop</code> : Arrêter un service</li>
                    <li><code>restart</code> : Redémarrer un service</li>
                    <li><code>status</code> : Afficher l'état d'un service</li>
                    <li><code>enable</code> : Activer au démarrage</li>
                    <li><code>disable</code> : Désactiver au démarrage</li>
                </ul>

                <h3>Exemples d'utilisation</h3>
                <div class="highlight">
                    <p><strong>systemctl start apache2</strong> : Démarrer Apache</p>
                    <p><strong>systemctl status sshd</strong> : État du service SSH</p>
                    <p><strong>systemctl enable nginx</strong> : Activer au démarrage</p>
                    <p><strong>systemctl restart mysql</strong> : Redémarrer MySQL</p>
                </div>

                <h3>Commandes d'information</h3>
                <ul>
                    <li><code>systemctl list-units</code> : Lister les unités actives</li>
                    <li><code>systemctl list-unit-files</code> : Lister toutes les unités</li>
                    <li><code>systemctl --failed</code> : Afficher les services en échec</li>
                </ul>
            `
        }
    };

    // Additional explanations for other interactive elements
    const additionalExplanations = {
        'resource-cisco': {
            title: 'Cisco Networking Academy - Simulations Interactives',
            content: `
                <h3>Description</h3>
                <p>La Cisco Networking Academy offre des simulations interactives et des animations 3D pour comprendre les protocoles réseau et les services système.</p>

                <h3>Modules disponibles</h3>
                <ul>
                    <li><strong>Protocoles TCP/IP</strong> : Simulation du routage et commutation</li>
                    <li><strong>Active Directory</strong> : Gestion des utilisateurs et groupes</li>
                    <li><strong>Services Windows</strong> : Configuration et dépannage</li>
                    <li><strong>Réseaux locaux</strong> : VLAN, DHCP, DNS</li>
                </ul>

                <h3>Avantages pédagogiques</h3>
                <div class="highlight">
                    <p><strong>Simulations 3D</strong> : Visualisation immersive des concepts</p>
                    <p><strong>Exercices pratiques</strong> : Configuration en temps réel</p>
                    <p><strong>Certifications</strong> : Préparation aux examens Cisco</p>
                    <p><strong>Communauté</strong> : Forums et groupes d'étude</p>
                </div>

                <h3>Comment utiliser</h3>
                <ul>
                    <li>Créer un compte gratuit sur netacad.com</li>
                    <li>Choisir un cours selon votre niveau</li>
                    <li>Suivre les labs dans l'ordre recommandé</li>
                    <li>Participer aux forums de discussion</li>
                </ul>

                <div class="warning">
                    <strong>💡 Conseil :</strong> Commencez par les modules de base avant de passer aux configurations avancées.
                </div>
            `
        },
        'resource-csfieldguide': {
            title: 'Computer Science Field Guide - Animations Interactives',
            content: `
                <h3>Description</h3>
                <p>Un guide pédagogique complet avec des animations interactives pour comprendre l'informatique fondamentale.</p>

                <h3>Domaines couverts</h3>
                <ul>
                    <li><strong>Algorithmes</strong> : Tri, recherche, complexité</li>
                    <li><strong>Structures de données</strong> : Listes, arbres, graphes</li>
                    <li><strong>Réseaux</strong> : Protocoles, routage, sécurité</li>
                    <li><strong>Systèmes d'exploitation</strong> : Processus, mémoire, fichiers</li>
                </ul>

                <h3>Fonctionnalités interactives</h3>
                <div class="highlight">
                    <p><strong>Visualisations</strong> : Animations pas à pas des algorithmes</p>
                    <p><strong>Exercices</strong> : Tests de compréhension intégrés</p>
                    <p><strong>Exemples concrets</strong> : Applications réelles des concepts</p>
                    <p><strong>Multilingue</strong> : Disponible en plusieurs langues</p>
                </div>

                <h3>Méthodologie recommandée</h3>
                <ul>
                    <li>Lire le texte explicatif d'abord</li>
                    <li>Explorer les animations interactives</li>
                    <li>Résoudre les exercices proposés</li>
                    <li>Appliquer les concepts dans des projets</li>
                </ul>
            `
        },
        'resource-powercert': {
            title: 'PowerCert Animated Videos - Vidéos Pédagogiques',
            content: `
                <h3>Description</h3>
                <p>Chaîne YouTube spécialisée dans les vidéos animées expliquant les concepts complexes de l'informatique de manière simple et visuelle.</p>

                <h3>Thèmes principaux</h3>
                <ul>
                    <li><strong>LDAP</strong> : Protocole d'annuaire</li>
                    <li><strong>Active Directory</strong> : Services d'annuaire Microsoft</li>
                    <li><strong>Protocoles de messagerie</strong> : SMTP, POP, IMAP</li>
                    <li><strong>Services Windows</strong> : WSUS, WDS, déploiement</li>
                </ul>

                <h3>Format des vidéos</h3>
                <div class="highlight">
                    <p><strong>Durée courte</strong> : 5-15 minutes par concept</p>
                    <p><strong>Animations</strong> : Visualisations claires et précises</p>
                    <p><strong>Exemples pratiques</strong> : Scénarios d'utilisation réels</p>
                    <p><strong>Progression logique</strong> : Du simple au complexe</p>
                </div>

                <h3>Comment tirer le meilleur parti</h3>
                <ul>
                    <li>S'abonner à la chaîne pour les nouvelles vidéos</li>
                    <li>Activer les notifications pour les playlists</li>
                    <li>Prendre des notes pendant le visionnage</li>
                    <li>Revoir les vidéos complexes plusieurs fois</li>
                </ul>
            `
        },
        'resource-networksimulator': {
            title: 'NetworkSimulator.com - Simulateur de Réseau',
            content: `
                <h3>Description</h3>
                <p>Simulateur en ligne permettant de visualiser le flux de données dans un réseau et de tester les commandes Linux en temps réel.</p>

                <h3>Fonctionnalités principales</h3>
                <ul>
                    <li><strong>Visualisation du flux</strong> : Animation des paquets réseau</li>
                    <li><strong>Commandes Linux</strong> : Terminal intégré pour les tests</li>
                    <li><strong>Tables de routage</strong> : Configuration et visualisation</li>
                    <li><strong>Topologies réseau</strong> : Création de réseaux personnalisés</li>
                </ul>

                <h3>Types d'exercices</h3>
                <div class="highlight">
                    <p><strong>Débogage réseau</strong> : Identifier les problèmes de connectivité</p>
                    <p><strong>Configuration routeur</strong> : Paramétrage des interfaces</p>
                    <p><strong>Test de commandes</strong> : Validation des configurations Linux</p>
                    <p><strong>Scénarios réels</strong> : Simulation d'environnements professionnels</p>
                </div>

                <h3>Conseils d'utilisation</h3>
                <ul>
                    <li>Commencer par les tutoriels de base</li>
                    <li>Utiliser le mode pas à pas pour comprendre</li>
                    <li>Sauvegarder vos configurations</li>
                    <li>Comparer avec des réseaux réels</li>
                </ul>
            `
        },
        'resource-w3schools': {
            title: 'W3Schools Networking - Apprentissage Interactif',
            content: `
                <h3>Description</h3>
                <p>Plateforme d'apprentissage en ligne offrant des animations simples pour comprendre les bases des réseaux informatiques.</p>

                <h3>Modules réseau</h3>
                <ul>
                    <li><strong>Modèle OSI</strong> : Les 7 couches du modèle</li>
                    <li><strong>TCP/IP</strong> : Protocoles de base d'Internet</li>
                    <li><strong>DNS</strong> : Résolution des noms de domaine</li>
                    <li><strong>Protocoles de messagerie</strong> : Email et transferts</li>
                </ul>

                <h3>Outils pédagogiques</h3>
                <div class="highlight">
                    <p><strong>Editeur en ligne</strong> : Test des exemples en direct</p>
                    <p><strong>Quiz interactifs</strong> : Validation des connaissances</p>
                    <p><strong>Références</strong> : Documentation complète</p>
                    <p><strong>Exemples pratiques</strong> : Code et configurations</p>
                </div>

                <h3>Parcours d'apprentissage</h3>
                <ul>
                    <li>Commencer par le modèle OSI</li>
                    <li>Explorer TCP/IP ensuite</li>
                    <li>Pratiquer avec l'éditeur en ligne</li>
                    <li>Passer les quiz pour valider</li>
                </ul>
            `
        },
        'resource-linuxjourney': {
            title: 'Interactive Linux Tutorial - Terminal Intégré',
            content: `
                <h3>Description</h3>
                <p>Tutoriel Linux interactif avec un terminal intégré permettant de pratiquer les commandes en temps réel.</p>

                <h3>Contenu du cours</h3>
                <ul>
                    <li><strong>Commandes de base</strong> : ls, cd, pwd, mkdir</li>
                    <li><strong>Scripts Bash</strong> : Programmation shell</li>
                    <li><strong>Redirections</strong> : Entrée/sortie des commandes</li>
                    <li><strong>Tubes (pipes)</strong> : Chaînage de commandes</li>
                </ul>

                <h3>Environnement d'apprentissage</h3>
                <div class="highlight">
                    <p><strong>Terminal intégré</strong> : Pratique immédiate des commandes</p>
                    <p><strong>Exercices guidés</strong> : Instructions pas à pas</p>
                    <p><strong>Validation automatique</strong> : Correction en temps réel</p>
                    <p><strong>Progression adaptative</strong> : Difficulté croissante</p>
                </div>

                <h3>Méthode recommandée</h3>
                <ul>
                    <li>Lire les explications théoriques</li>
                    <li>Tester chaque commande dans le terminal</li>
                    <li>Résoudre les exercices proposés</li>
                    <li>Revenir aux concepts difficiles</li>
                </ul>
            `
        },
        'resource-cloudflare': {
            title: 'Cloudflare Learning - Sécurité et Réseaux',
            content: `
                <h3>Description</h3>
                <p>Ressources pédagogiques de Cloudflare expliquant les concepts de sécurité réseau et d'authentification.</p>

                <h3>Sujets couverts</h3>
                <ul>
                    <li><strong>Kerberos</strong> : Protocole d'authentification</li>
                    <li><strong>Chiffrement</strong> : SSL/TLS, certificats</li>
                    <li><strong>VPN</strong> : Réseaux privés virtuels</li>
                    <li><strong>DNSSEC</strong> : Sécurité du DNS</li>
                </ul>

                <h3>Format pédagogique</h3>
                <div class="highlight">
                    <p><strong>Articles détaillés</strong> : Explications approfondies</p>
                    <p><strong>Infographies</strong> : Visualisations complexes simplifiées</p>
                    <p><strong>Exemples concrets</strong> : Cas d'usage réels</p>
                    <p><strong>Mises à jour régulières</strong> : Contenu frais et actuel</p>
                </div>

                <h3>Approche d'apprentissage</h3>
                <ul>
                    <li>Commencer par les bases de la sécurité</li>
                    <li>Explorer les protocoles d'authentification</li>
                    <li>Comprendre le chiffrement des communications</li>
                    <li>Appliquer aux architectures modernes</li>
                </ul>
            `
        },
        'resource-guide': {
            title: 'Guide Pédagogique - Méthodologie d\'Apprentissage',
            content: `
                <h3>Description</h3>
                <p>Guide méthodologique pour optimiser l'apprentissage des concepts informatiques à travers une approche structurée.</p>

                <h3>Les 3 étapes essentielles</h3>
                <div class="pedagogical-guide">
                    <div class="step-detail">
                        <h4>1. Regarder une animation</h4>
                        <p>Visualisez les concepts abstraits à travers des animations interactives qui rendent les idées complexes plus accessibles.</p>
                        <ul>
                            <li>Comprendre le fonctionnement visuel</li>
                            <li>Identifier les étapes clés du processus</li>
                            <li>Mémoriser les concepts de base</li>
                        </ul>
                    </div>

                    <div class="step-detail">
                        <h4>2. Pratiquer dans un terminal</h4>
                        <p>Appliquez immédiatement les connaissances théoriques dans un environnement pratique sécurisé.</p>
                        <ul>
                            <li>Tester les commandes apprises</li>
                            <li>Expérimenter avec différents paramètres</li>
                            <li>Développer la confiance en soi</li>
                        </ul>
                    </div>

                    <div class="step-detail">
                        <h4>3. Appliquer dans un scénario réel</h4>
                        <p>Transférez vos compétences dans des situations concrètes et professionnelles.</p>
                        <ul>
                            <li>Résoudre des problèmes réels</li>
                            <li>Intégrer plusieurs concepts</li>
                            <li>Développer l'expertise pratique</li>
                        </ul>
                    </div>
                </div>

                <h3>Conseils pour réussir</h3>
                <div class="highlight">
                    <p><strong>Régularité</strong> : Pratiquez quotidiennement plutôt que intensivement</p>
                    <p><strong>Progression</strong> : Avancez étape par étape sans brûler les étapes</p>
                    <p><strong>Persévérance</strong> : Les concepts difficiles demandent du temps</p>
                    <p><strong>Application</strong> : Utilisez vos connaissances dans des projets personnels</p>
                </div>

                <h3>Outils recommandés</h3>
                <ul>
                    <li><strong>Virtualisation</strong> : Créez des environnements de test isolés</li>
                    <li><strong>Documentation</strong> : Gardez des notes organisées de vos apprentissages</li>
                    <li><strong>Communauté</strong> : Participez à des forums et groupes d'étude</li>
                    <li><strong>Projets</strong> : Appliquez vos connaissances dans des projets concrets</li>
                </ul>
            `
        }
    };

    // Données des simulations interactives
    const simulationExplanations = {
        'terminal-simulator': {
            title: 'Terminal Linux Interactif - Simulateur Complet',
            content: `
                <h3>Description</h3>
                <p>Simulateur de terminal Linux complet avec toutes les fonctionnalités d'un vrai terminal : historique des commandes, auto-complétion, et visualisation des résultats en temps réel.</p>

                <h3>Fonctionnalités principales</h3>
                <ul>
                    <li><strong>Auto-complétion</strong> : Appuyez sur Tab pour compléter les commandes</li>
                    <li><strong>Historique</strong> : Utilisez les flèches ↑↓ pour naviguer dans l'historique</li>
                    <li><strong>Commandes multi-lignes</strong> : Support des scripts sur plusieurs lignes</li>
                    <li><strong>Visualisation temps réel</strong> : Résultats affichés instantanément</li>
                </ul>

                <h3>Commandes disponibles</h3>
                <div class="highlight">
                    <p><strong>Navigation</strong> : cd, pwd, ls, tree</p>
                    <p><strong>Fichiers</strong> : touch, mkdir, cp, mv, rm</p>
                    <p><strong>Texte</strong> : cat, grep, sed, awk</p>
                    <p><strong>Processus</strong> : ps, top, kill, bg, fg</p>
                    <p><strong>Réseau</strong> : ping, ifconfig, netstat</p>
                    <p><strong>Système</strong> : df, du, free, uname</p>
                </div>

                <h3>Comment utiliser le simulateur</h3>
                <div class="terminal-demo">
                    <div class="demo-step">
                        <strong>1. Tapez une commande :</strong>
                        <code>$ ls -la</code>
                    </div>
                    <div class="demo-step">
                        <strong>2. Appuyez sur Entrée pour exécuter</strong>
                    </div>
                    <div class="demo-step">
                        <strong>3. Utilisez Tab pour l'auto-complétion</strong>
                    </div>
                    <div class="demo-step">
                        <strong>4. Flèches ↑↓ pour l'historique</strong>
                    </div>
                </div>

                <h3>Exemples d'utilisation</h3>
                <ul>
                    <li>Pratiquez les commandes de base sans risque</li>
                    <li>Testez des combinaisons de commandes avec les pipes</li>
                    <li>Expérimentez avec les redirections d'entrée/sortie</li>
                    <li>Apprenez les raccourcis clavier du terminal</li>
                </ul>

                <div class="warning">
                    <strong>💡 Conseil :</strong> Commencez par des commandes simples comme <code>ls</code>, <code>cd</code>, et <code>pwd</code> avant de passer aux commandes plus complexes.
                </div>
            `
        }
    };

    // Données des exercices interactifs
    const exerciseData = {
        'file-management': {
            title: '🏗️ Gestion des Fichiers - Débutant',
            content: `
                <h3>Objectif</h3>
                <p>Créez une structure de répertoires organisée et manipulez des fichiers en utilisant les commandes de base de Linux.</p>

                <h3>Tâches à accomplir</h3>
                <div class="exercise-tasks">
                    <div class="task">
                        <h4>1. Créer la structure de base</h4>
                        <p>Créez les répertoires suivants dans votre répertoire personnel :</p>
                        <ul>
                            <li><code>mkdir -p ~/projets/linux/scripts</code></li>
                            <li><code>mkdir -p ~/projets/linux/docs</code></li>
                            <li><code>mkdir -p ~/projets/linux/backup</code></li>
                        </ul>
                    </div>
                </div>
            `
        }
    };

    // Function to open modal with command explanation
    function openModal(command) {
        if (commandExplanations[command]) {
            modalTitle.textContent = commandExplanations[command].title;
            modalContent.innerHTML = `
                <div class="loading-spinner"></div>
                <div class="loading-text">Chargement de l'explication détaillée...</div>
            `;
            modalContent.classList.add('loading');
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Reset navigation buttons
            currentCommandIndex = Object.keys(commandExplanations).indexOf(command);
            currentCommandList = Object.keys(commandExplanations);
            updateNavigationButtons();

            // Simulate loading time for better UX
            setTimeout(() => {
                modalContent.innerHTML = commandExplanations[command].content;
                modalContent.classList.remove('loading');
            }, 300);
        }
    }

    // Function to close modal
    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Function to update navigation buttons
    function updateNavigationButtons() {
        modalPrev.disabled = currentCommandIndex === 0;
        modalNext.disabled = currentCommandIndex === currentCommandList.length - 1;
    }

    // Event listeners for modal
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Navigation buttons
    modalPrev.addEventListener('click', function() {
        if (currentCommandIndex > 0) {
            currentCommandIndex--;
            const prevCommand = currentCommandList[currentCommandIndex];
            openModal(prevCommand);
        }
    });

    modalNext.addEventListener('click', function() {
        if (currentCommandIndex < currentCommandList.length - 1) {
            currentCommandIndex++;
            const nextCommand = currentCommandList[currentCommandIndex];
            openModal(nextCommand);
        }
    });

    // Add click event to command cards
    document.addEventListener('click', function(e) {
        const commandCard = e.target.closest('.command-card');
        if (commandCard) {
            const command = commandCard.dataset.command;
            if (command && commandExplanations[command]) {
                openModal(command);
            }
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (modalOverlay.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeModal();
            } else if (e.key === 'ArrowLeft' && !modalPrev.disabled) {
                modalPrev.click();
            } else if (e.key === 'ArrowRight' && !modalNext.disabled) {
                modalNext.click();
            }
        }
    });

    // Function to open simulation modal
    function openSimulationModal(simulation) {
        if (simulationExplanations[simulation]) {
            modalTitle.textContent = simulationExplanations[simulation].title;
            modalContent.innerHTML = `
                <div class="loading-spinner"></div>
                <div class="loading-text">Chargement de la simulation...</div>
            `;
            modalContent.classList.add('loading');
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Simulate loading time for better UX
            setTimeout(() => {
                modalContent.innerHTML = simulationExplanations[simulation].content;
                modalContent.classList.remove('loading');
            }, 300);
        }
    }

    // Function to open exercise modal
    function openExerciseModal(exercise) {
        if (exerciseData[exercise]) {
            modalTitle.textContent = exerciseData[exercise].title;
            modalContent.innerHTML = `
                <div class="loading-spinner"></div>
                <div class="loading-text">Chargement de l'exercice...</div>
            `;
            modalContent.classList.add('loading');
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Simulate loading time for better UX
            setTimeout(() => {
                modalContent.innerHTML = exerciseData[exercise].content;
                modalContent.classList.remove('loading');
            }, 300);
        }
    }

    // Animation des sections au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = '0s';
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Animation des cartes de commandes
    const commandCards = document.querySelectorAll('.command-card');

    commandCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;

        card.addEventListener('click', function() {
            // Animation de clic
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);

            // Animation du terminal
            const terminal = this.querySelector('.terminal');
            if (terminal) {
                terminal.style.animation = 'none';
                setTimeout(() => {
                    terminal.style.animation = 'slideInLeft 0.8s ease-out';
                }, 10);
            }
        });
    });

    // Animation des cartes de ressources
    const resourceCards = document.querySelectorAll('.resource-card');

    resourceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;

        card.addEventListener('click', function() {
            // Animation de clic
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);

            // Ouvrir la modale avec les explications détaillées
            const resource = this.dataset.resource;
            if (additionalExplanations[resource]) {
                openModal(additionalExplanations[resource]);
            }
        });
    });

    // Animation des cartes de simulations
    const simulationCards = document.querySelectorAll('.simulation-card');

    simulationCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;

        card.addEventListener('click', function() {
            // Animation de clic
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);

            // Ouvrir la modale de simulation
            const simulation = this.dataset.simulation;
            if (simulationExplanations[simulation]) {
                openSimulationModal(simulationExplanations[simulation]);
            }
        });
    });

    // Animation des cartes d'exercices
    const exerciseCards = document.querySelectorAll('.exercise-card');

    exerciseCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;

        card.addEventListener('click', function() {
            // Animation de clic
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);

            // Ouvrir l'exercice
            const exercise = this.dataset.exercise;
            if (exerciseData[exercise]) {
                openExerciseModal(exerciseData[exercise]);
            }
        });
    });

    // Animation des pipes
    const pipes = document.querySelectorAll('.pipe');
    pipes.forEach((pipe, index) => {
        pipe.style.animationDelay = `${index * 0.5}s`;
    });

    // Animation des lignes de sortie du script
    const outputLines = document.querySelectorAll('.output-line');
    outputLines.forEach((line, index) => {
        line.style.animationDelay = `${index * 0.3}s`;
    });

    // Navigation smooth
    const smoothNavLinks = document.querySelectorAll('.nav-link');
    smoothNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animation du header
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop) {
            // Scroll down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scroll up
            header.style.transform = 'translateY(0)';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    // Animation des exemples de redirection
    const examples = document.querySelectorAll('.example');
    examples.forEach((example, index) => {
        example.style.animationDelay = `${index * 0.2}s`;
    });

    // Fonction pour animer les commandes Linux
    function animateLinuxCommands() {
        const commands = ['ls -la', 'cp file.txt backup/', 'mv old.txt new.txt', 'rm temp.txt', 'pwd', 'cat file.txt', 'grep "error" log.txt'];
        let currentIndex = 0;

        setInterval(() => {
            const commandCards = document.querySelectorAll('.command-card');
            if (commandCards.length > 0) {
                // Reset previous animation
                commandCards.forEach(card => {
                    card.style.boxShadow = 'none';
                });

                // Animate current card
                if (currentIndex < commandCards.length) {
                    commandCards[currentIndex].style.boxShadow = '0 0 30px rgba(74, 222, 128, 0.5)';
                    currentIndex++;
                } else {
                    currentIndex = 0;
                }
            }
        }, 2000);
    }

    // Démarrer l'animation des commandes
    animateLinuxCommands();

    // Animation des redirections
    function animateRedirections() {
        const commandBoxes = document.querySelectorAll('.command-box');
        const resultBox = document.querySelector('.result-box');

        setInterval(() => {
            commandBoxes.forEach((box, index) => {
                setTimeout(() => {
                    box.style.background = 'rgba(74, 222, 128, 0.3)';
                    setTimeout(() => {
                        box.style.background = 'rgba(255, 255, 255, 0.1)';
                    }, 500);
                }, index * 1000);
            });

            setTimeout(() => {
                if (resultBox) {
                    resultBox.style.background = 'rgba(74, 222, 128, 0.5)';
                    setTimeout(() => {
                        resultBox.style.background = 'rgba(74, 222, 128, 0.2)';
                    }, 1000);
                }
            }, 3000);
        }, 5000);
    }

    // Démarrer l'animation des redirections
    animateRedirections();

    // Animation du script Bash
    function animateScript() {
        const outputLines = document.querySelectorAll('.output-line');

        outputLines.forEach((line, index) => {
            setTimeout(() => {
                line.style.opacity = '1';
                line.style.transform = 'translateX(0)';
            }, index * 500);
        });
    }

    // Observer pour déclencher l'animation du script
    const scriptSection = document.querySelector('#bash-scripts');
    if (scriptSection) {
        const scriptObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateScript();
                }
            });
        }, { threshold: 0.5 });

        scriptObserver.observe(scriptSection);
    }

    // Animation des commandes Windows
    function animateWindowsCommands() {
        const windowsCards = document.querySelectorAll('.windows-card');

        windowsCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.2}s`;

            // Animation des boutons d'options
            const optionBtns = card.querySelectorAll('.option-btn');
            optionBtns.forEach((btn, btnIndex) => {
                btn.addEventListener('click', function() {
                    // Animation de clic
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 150);

                    // Changer la commande affichée
                    const terminal = card.querySelector('.windows-terminal');
                    if (terminal) {
                        const commandLine = terminal.querySelector('.command-line');
                        const cmd = this.getAttribute('data-cmd');

                        if (cmd) {
                            let newCommand = 'C:\\> ';
                            if (card.querySelector('h3').textContent.includes('ipconfig')) {
                                newCommand += `ipconfig ${cmd}`;
                            } else if (card.querySelector('h3').textContent.includes('nslookup')) {
                                if (cmd === 'google.com') {
                                    newCommand += 'nslookup google.com';
                                } else if (cmd === '-type=MX') {
                                    newCommand += 'nslookup -type=MX google.com';
                                } else if (cmd === 'server=8.8.8.8') {
                                    newCommand += 'nslookup server=8.8.8.8 google.com';
                                }
                            } else if (card.querySelector('h3').textContent.includes('shutdown')) {
                                newCommand += `shutdown ${cmd}`;
                            }

                            commandLine.textContent = newCommand;

                            // Animation de la commande
                            commandLine.style.animation = 'none';
                            setTimeout(() => {
                                commandLine.style.animation = 'pulse 0.5s ease-in-out';
                            }, 10);
                        }
                    }
                });
            });
        });
    }

    // Démarrer l'animation des commandes Windows
    animateWindowsCommands();

    // Animation des boutons GPO
    const gpoBtns = document.querySelectorAll('.gpo-btn');
    gpoBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);

            // Animation des nœuds GPO
            const gpoNodes = document.querySelectorAll('.gpo-node');
            gpoNodes.forEach((node, index) => {
                setTimeout(() => {
                    node.style.background = 'rgba(34, 197, 94, 0.4)';
                    setTimeout(() => {
                        node.style.background = '';
                    }, 1000);
                }, index * 200);
            });
        });
    });

    // Animation des services Windows
    function animateWindowsServices() {
        // Animation des lignes réseau WSUS
        const networkLines = document.querySelectorAll('.network-line');
        networkLines.forEach((line, index) => {
            line.style.animationDelay = `${index * 0.5}s`;
        });

        // Animation des clients
        const clientComputers = document.querySelectorAll('.client-computer');
        clientComputers.forEach((client, index) => {
            client.style.animationDelay = `${index * 1}s`;
        });

        // Animation du serveur WDS
        const wdsServer = document.querySelector('.wds-server');
        if (wdsServer) {
            wdsServer.addEventListener('click', function() {
                const components = this.querySelectorAll('.component');
                components.forEach((component, index) => {
                    setTimeout(() => {
                        component.style.background = 'rgba(34, 197, 94, 0.4)';
                        setTimeout(() => {
                            component.style.background = 'rgba(255, 255, 255, 0.1)';
                        }, 1000);
                    }, index * 300);
                });
            });
        }

        // Animation du PXE boot
        const pxeBoot = document.querySelector('.pxe-boot');
        if (pxeBoot) {
            pxeBoot.addEventListener('click', function() {
                this.style.animation = 'pxeSignal 1s ease-in-out';
                setTimeout(() => {
                    this.style.animation = 'pxeSignal 2s ease-in-out infinite';
                }, 1000);
            });
        }

        // Animation du nouvel ordinateur
        const newComputer = document.querySelector('.new-computer');
        if (newComputer) {
            newComputer.addEventListener('click', function() {
                this.style.animation = 'computerInstall 1s ease-in-out';
                setTimeout(() => {
                    this.style.animation = 'computerInstall 3s ease-in-out infinite';
                }, 1000);
            });
        }
    }

    // Démarrer l'animation des services Windows
    animateWindowsServices();

    // Animation d'Active Directory
    function animateActiveDirectory() {
        // Animation des utilisateurs et ordinateurs
        const users = document.querySelectorAll('.user');
        const computers = document.querySelectorAll('.computer');

        users.forEach((user, index) => {
            user.style.animationDelay = `${index * 0.3}s`;
            user.style.animation = 'fadeInUp 1s ease-out forwards';
        });

        computers.forEach((computer, index) => {
            computer.style.animationDelay = `${index * 0.3}s`;
            computer.style.animation = 'fadeInUp 1s ease-out forwards';
        });

        // Animation des domaines
        const domains = document.querySelectorAll('.domain');
        domains.forEach((domain, index) => {
            domain.style.animationDelay = `${index * 0.5}s`;
            domain.style.animation = 'slideInLeft 0.8s ease-out forwards';
        });
    }

    // Animation LDAP
    function animateLDAP() {
        const ldapNodes = document.querySelectorAll('.ldap-node');
        ldapNodes.forEach((node, index) => {
            node.style.animationDelay = `${index * 0.2}s`;
            node.style.animation = 'fadeInDown 1s ease-out forwards';
        });

        // Animation de la requête LDAP
        const queryResult = document.querySelector('.query-result');
        if (queryResult) {
            setTimeout(() => {
                queryResult.style.opacity = '0';
                setTimeout(() => {
                    queryResult.style.opacity = '1';
                    queryResult.style.animation = 'typeWriter 2s ease-in-out';
                }, 1000);
            }, 2000);
        }
    }

    // Animation Kerberos
    function animateKerberos() {
        const kerberosSteps = document.querySelectorAll('.kerberos-step');
        kerberosSteps.forEach((step, index) => {
            step.style.animationDelay = `${index * 0.5}s`;
            step.style.animation = 'slideInRight 0.8s ease-out forwards';
        });

        // Animation du flux Kerberos
        setTimeout(() => {
            kerberosSteps.forEach((step, index) => {
                setTimeout(() => {
                    step.style.background = 'rgba(74, 222, 128, 0.3)';
                    setTimeout(() => {
                        step.style.background = 'rgba(255, 255, 255, 0.1)';
                    }, 1000);
                }, index * 800);
            });
        }, 3000);
    }

    // Observer pour déclencher les animations AD
    const adSection = document.querySelector('#active-directory');
    if (adSection) {
        const adObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateActiveDirectory();
                    animateLDAP();
                    animateKerberos();
                }
            });
        }, { threshold: 0.3 });

        adObserver.observe(adSection);
    }

    // Animation des GPO
    function animateGPO() {
        // Animation de la hiérarchie
        const hierarchyLevels = document.querySelectorAll('.hierarchy-level');
        hierarchyLevels.forEach((level, index) => {
            level.style.animationDelay = `${index * 0.3}s`;
            level.style.animation = 'fadeInUp 1s ease-out forwards';
        });

        // Animation des flèches de hiérarchie
        const hierarchyArrows = document.querySelectorAll('.hierarchy-arrow');
        hierarchyArrows.forEach((arrow, index) => {
            arrow.style.animationDelay = `${index * 0.3 + 0.5}s`;
            arrow.style.animation = 'bounce 1s ease-in-out infinite';
        });

        // Animation des paramètres GPO
        const settings = document.querySelectorAll('.setting');
        settings.forEach((setting, index) => {
            setting.style.animationDelay = `${index * 0.1}s`;
            setting.style.animation = 'slideInLeft 0.8s ease-out forwards';
        });

        // Animation des outils de gestion
        const tools = document.querySelectorAll('.tool');
        tools.forEach((tool, index) => {
            tool.style.animationDelay = `${index * 0.2}s`;
            tool.style.animation = 'fadeInUp 1s ease-out forwards';
        });

        // Animation des cartes d'exemple
        const exampleCards = document.querySelectorAll('.example-card');
        exampleCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.15}s`;
            card.style.animation = 'slideInRight 0.8s ease-out forwards';
        });
    }

    // Observer pour déclencher les animations GPO
    const gpoSection = document.querySelector('#gpo');
    if (gpoSection) {
        const gpoObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateGPO();
                }
            });
        }, { threshold: 0.3 });

        gpoObserver.observe(gpoSection);
    }

    // Animation des protocoles de messagerie
    function animateMessaging() {
        // Animation des flux POP3
        const pop3Steps = document.querySelectorAll('.pop3-flow .flow-step');
        pop3Steps.forEach((step, index) => {
            step.style.animationDelay = `${index * 0.5}s`;
            step.style.animation = 'slideInLeft 0.8s ease-out forwards';
        });

        // Animation des flux IMAP
        const imapSteps = document.querySelectorAll('.imap-flow .flow-step');
        imapSteps.forEach((step, index) => {
            step.style.animationDelay = `${index * 0.5}s`;
            step.style.animation = 'slideInRight 0.8s ease-out forwards';
        });

        // Animation des flux SMTP
        const smtpSteps = document.querySelectorAll('.smtp-flow .flow-step');
        smtpSteps.forEach((step, index) => {
            step.style.animationDelay = `${index * 0.5}s`;
            step.style.animation = 'fadeInUp 1s ease-out forwards';
        });

        // Animation des messages
        const messages = document.querySelectorAll('.message');
        messages.forEach((message, index) => {
            message.style.animationDelay = `${index * 0.2}s`;
            message.style.animation = 'fadeIn 1s ease-in-out infinite alternate';
        });

        // Animation des clients multiples IMAP
        const emailClients = document.querySelectorAll('.email-clients .email-client');
        emailClients.forEach((client, index) => {
            client.style.animationDelay = `${index * 0.3}s`;
            client.style.animation = 'bounce  2s ease-in-out infinite';
        });

        // Animation du routage SMTP
        const routeSteps = document.querySelectorAll('.route-step');
        routeSteps.forEach((step, index) => {
            step.style.animationDelay = `${index * 0.4}s`;
            step.style.animation = 'pulse 1s ease-in-out infinite';
        });

        // Animation des cellules de comparaison
        const comparisonCells = document.querySelectorAll('.comparison-cell');
        comparisonCells.forEach((cell, index) => {
            cell.style.animationDelay = `${index * 0.1}s`;
            cell.style.animation = 'fadeInUp 1s ease-out forwards';
        });
    }

    // Observer pour déclencher les animations de messagerie
    const messagingSection = document.querySelector('#messaging');
    if (messagingSection) {
        const messagingObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateMessaging();
                }
            });
        }, { threshold: 0.3 });

        messagingObserver.observe(messagingSection);
    }

    // Animation des exercices
    function animateExercises() {
        // Animation des sections d'exercice
        const exerciseSections = document.querySelectorAll('.exercise-section');
        exerciseSections.forEach((section, index) => {
            section.style.animationDelay = `${index * 0.3}s`;
            section.style.animation = 'fadeInUp 1s ease-out forwards';
        });

        // Animation des lignes de sortie des scripts
        const outputLines = document.querySelectorAll('.output-line');
        outputLines.forEach((line, index) => {
            line.style.animationDelay = `${index * 0.2}s`;
            line.style.animation = 'typeWriter 1s ease-in-out forwards';
        });

        // Animation des concepts
        const concepts = document.querySelectorAll('.concept');
        concepts.forEach((concept, index) => {
            concept.style.animationDelay = `${index * 0.1}s`;
            concept.style.animation = 'bounce 1s ease-in-out forwards';
        });

        // Animation des commandes Windows
        const commandItems = document.querySelectorAll('.command-item');
        commandItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.2}s`;
            item.style.animation = 'slideInLeft 0.8s ease-out forwards';
        });

        // Animation des étapes de solution
        const steps = document.querySelectorAll('.solution-steps .step');
        steps.forEach((step, index) => {
            step.style.animationDelay = `${index * 0.3}s`;
            step.style.animation = 'slideInRight 0.8s ease-out forwards';
        });

        // Animation des paramètres de configuration
        const params = document.querySelectorAll('.param');
        params.forEach((param, index) => {
            param.style.animationDelay = `${index * 0.1}s`;
            param.style.animation = 'fadeIn 1s ease-in-out forwards';
        });
    }

    // Observer pour déclencher les animations d'exercices
    const exercisesSection = document.querySelector('#exercises');
    if (exercisesSection) {
        const exercisesObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateExercises();
                }
            });
        }, { threshold: 0.3 });

        exercisesObserver.observe(exercisesSection);
    }

    // Effet de particules en arrière-plan (optionnel)
    function createParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles';
        document.body.appendChild(particlesContainer);

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    // Créer les particules
    createParticles();
});

// Styles CSS pour les particules
const particleStyles = `
.particles {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
}

.particle {
    position: absolute;
    width: 2px;
    height: 2px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    animation: float 20s linear infinite;
}

@keyframes float {
    from {
        transform: translateY(100vh) rotate(0deg);
        opacity: 0;
    }
    10% {
        opacity: 1;
    }
    90% {
        opacity: 1;
    }
    to {
        transform: translateY(-100vh) rotate(360deg);
        opacity: 0;
    }
}
`;

// Ajouter les styles des particules
const styleSheet = document.createElement('style');
styleSheet.textContent = particleStyles;
document.head.appendChild(styleSheet);

// Classe TerminalSimulator - Simulateur de terminal Linux interactif
class TerminalSimulator {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error(`Container with ID '${containerId}' not found`);
            return;
        }

        this.output = this.container.querySelector('#terminal-output');
        this.input = this.container.querySelector('#terminal-input');
        this.prompt = this.container.querySelector('.terminal-prompt');

        if (!this.output || !this.input || !this.prompt) {
            console.error('Terminal elements not found in container');
            return;
        }

        this.history = [];
        this.historyIndex = -1;
        this.currentCommand = '';
        this.currentDirectory = '/home/user';
        this.fileSystem = this.initializeFileSystem();

        this.initializeTerminal();
        this.bindEvents();
    }

    initializeFileSystem() {
        return {
            '/': {
                type: 'directory',
                contents: {
                    'home': {
                        type: 'directory',
                        contents: {
                            'user': {
                                type: 'directory',
                                contents: {
                                    'Documents': {
                                        type: 'directory',
                                        contents: {
                                            'readme.txt': { type: 'file', content: 'Bienvenue dans votre simulateur Linux !' },
                                            'notes.txt': { type: 'file', content: 'Quelques notes importantes...' }
                                        }
                                    },
                                    'Downloads': {
                                        type: 'directory',
                                        contents: {}
                                    },
                                    'Desktop': {
                                        type: 'directory',
                                        contents: {
                                            'shortcut.lnk': { type: 'file', content: 'Raccourci vers une application' }
                                        }
                                    },
                                    'hello.sh': { type: 'file', content: '#!/bin/bash\necho "Hello, World!"' }
                                }
                            }
                        }
                    },
                    'etc': {
                        type: 'directory',
                        contents: {
                            'passwd': { type: 'file', content: 'root:x:0:0:root:/root:/bin/bash\nuser:x:1000:1000:user:/home/user:/bin/bash' },
                            'hosts': { type: 'file', content: '127.0.0.1 localhost\n::1 localhost' }
                        }
                    },
                    'var': {
                        type: 'directory',
                        contents: {
                            'log': {
                                type: 'directory',
                                contents: {
                                    'syslog': { type: 'file', content: 'System log entries...' }
                                }
                            }
                        }
                    }
                }
            }
        };
    }

    initializeTerminal() {
        // Nettoyer le contenu existant sauf la ligne de commande
        const commandLine = this.container.querySelector('.terminal-line:last-child');
        const allLines = this.output.querySelectorAll('.terminal-line');
        allLines.forEach((line, index) => {
            if (index < allLines.length - 1) { // Garder seulement la dernière ligne (celle avec l'input)
                line.remove();
            }
        });

        // Ajouter les messages de bienvenue
        this.addOutputLine('Bienvenue dans le Simulateur de Terminal Linux !', 'system');
        this.addOutputLine('Tapez "help" pour voir les commandes disponibles.', 'system');
        this.addOutputLine('', 'system');

        // Mettre à jour le prompt de la ligne de commande existante
        this.updatePrompt();
        this.input.focus();
    }

    bindEvents() {
        this.bindInputEvents();

        // Focus management
        this.container.addEventListener('click', () => {
            this.input.focus();
        });

        // Prevent default form submission
        this.container.addEventListener('submit', (e) => {
            e.preventDefault();
        });
    }

    handleKeyDown(e) {
        switch (e.key) {
            case 'Enter':
                e.preventDefault();
                this.executeCommand();
                break;
            case 'ArrowUp':
                e.preventDefault();
                this.navigateHistory('up');
                break;
            case 'ArrowDown':
                e.preventDefault();
                this.navigateHistory('down');
                break;
            case 'Tab':
                e.preventDefault();
                this.autoComplete();
                break;
            case 'Backspace':
                if (this.input.selectionStart === 0 && this.input.selectionEnd === 0) {
                    // Prevent backspacing into prompt
                    e.preventDefault();
                }
                break;
        }

        // Handle Ctrl+L (clear screen)
        if (e.ctrlKey && e.key === 'l') {
            e.preventDefault();
            this.clearScreen();
        }

        // Handle Ctrl+C (cancel current command)
        if (e.ctrlKey && e.key === 'c') {
            e.preventDefault();
            this.cancelCommand();
        }
    }

    handleInput(e) {
        this.currentCommand = this.input.textContent;
    }

    executeCommand() {
        const command = this.input.textContent.trim();
        if (command === '') return;

        // Add command to history
        this.history.push(command);
        this.historyIndex = this.history.length;

        // Clear the current input
        this.input.textContent = '';

        // Process command
        const result = this.processCommand(command);

        // Display result
        if (result.output) {
            result.output.forEach(line => {
                this.addOutputLine(line, result.type || 'output');
            });
        }

        // Add a new command line
        this.addNewCommandLine();

        // Scroll to bottom
        this.scrollToBottom();
    }

    addNewCommandLine() {
        const commandLine = document.createElement('div');
        commandLine.className = 'terminal-line';

        const promptSpan = document.createElement('span');
        promptSpan.className = 'terminal-prompt';
        promptSpan.textContent = this.getPromptText();

        const inputSpan = document.createElement('span');
        inputSpan.className = 'terminal-input';
        inputSpan.id = 'terminal-input';
        inputSpan.contentEditable = 'true';
        inputSpan.spellcheck = 'false';

        const cursorSpan = document.createElement('span');
        cursorSpan.className = 'terminal-cursor';
        cursorSpan.textContent = '█';

        commandLine.appendChild(promptSpan);
        commandLine.appendChild(inputSpan);
        commandLine.appendChild(cursorSpan);

        this.output.appendChild(commandLine);

        // Update references
        this.input = inputSpan;
        this.prompt = promptSpan;

        // Re-bind events to the new input
        this.bindInputEvents();

        // Focus the new input
        this.input.focus();
    }

    bindInputEvents() {
        this.input.addEventListener('keydown', (e) => this.handleKeyDown(e));
        this.input.addEventListener('input', (e) => this.handleInput(e));
    }

    processCommand(command) {
        const parts = command.split(' ');
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        switch (cmd) {
            case 'help':
                return this.cmdHelp();
            case 'ls':
                return this.cmdLs(args);
            case 'cd':
                return this.cmdCd(args);
            case 'pwd':
                return this.cmdPwd();
            case 'mkdir':
                return this.cmdMkdir(args);
            case 'touch':
                return this.cmdTouch(args);
            case 'cat':
                return this.cmdCat(args);
            case 'echo':
                return this.cmdEcho(args);
            case 'clear':
                return this.cmdClear();
            case 'whoami':
                return this.cmdWhoami();
            case 'date':
                return this.cmdDate();
            case 'uname':
                return this.cmdUname(args);
            case 'ps':
                return this.cmdPs();
            case 'df':
                return this.cmdDf();
            case 'free':
                return this.cmdFree();
            case 'history':
                return this.cmdHistory();
            default:
                return {
                    output: [`Commande '${cmd}' non trouvée. Tapez 'help' pour voir les commandes disponibles.`],
                    type: 'error'
                };
        }
    }

    cmdHelp() {
        return {
            output: [
                'Commandes disponibles :',
                '  help          - Afficher cette aide',
                '  ls [dossier]  - Lister le contenu d\'un dossier',
                '  cd [dossier]  - Changer de dossier',
                '  pwd           - Afficher le dossier actuel',
                '  mkdir <nom>   - Créer un dossier',
                '  touch <nom>   - Créer un fichier',
                '  cat <fichier> - Afficher le contenu d\'un fichier',
                '  echo [texte]  - Afficher du texte',
                '  clear         - Effacer l\'écran',
                '  whoami        - Afficher l\'utilisateur actuel',
                '  date          - Afficher la date et l\'heure',
                '  uname [-a]    - Afficher les informations système',
                '  ps            - Afficher les processus',
                '  df            - Afficher l\'espace disque',
                '  free          - Afficher la mémoire',
                '  history       - Afficher l\'historique des commandes',
                '',
                'Raccourcis clavier :',
                '  ↑/↓           - Naviguer dans l\'historique',
                '  Tab           - Auto-complétion',
                '  Ctrl+L        - Effacer l\'écran',
                '  Ctrl+C        - Annuler la commande'
            ],
            type: 'info'
        };
    }

    cmdLs(args) {
        const path = args[0] || '.';
        const targetPath = this.resolvePath(path);

        if (!targetPath) {
            return {
                output: [`ls: ${path}: Aucun fichier ou dossier de ce type`],
                type: 'error'
            };
        }

        const node = this.getNodeAtPath(targetPath);
        if (!node || node.type !== 'directory') {
            return {
                output: [`ls: ${path}: N'est pas un dossier`],
                type: 'error'
            };
        }

        const contents = Object.keys(node.contents);
        if (contents.length === 0) {
            return { output: [] };
        }

        // Sort: directories first, then files
        contents.sort((a, b) => {
            const aIsDir = node.contents[a].type === 'directory';
            const bIsDir = node.contents[b].type === 'directory';
            if (aIsDir && !bIsDir) return -1;
            if (!aIsDir && bIsDir) return 1;
            return a.localeCompare(b);
        });

        return {
            output: contents.map(name => {
                const item = node.contents[name];
                const prefix = item.type === 'directory' ? '/' : '';
                return `${name}${prefix}`;
            })
        };
    }

    cmdCd(args) {
        const path = args[0] || '~';

        if (path === '~') {
            this.currentDirectory = '/home/user';
            return { output: [] };
        }

        if (path === '..') {
            const parts = this.currentDirectory.split('/').filter(p => p);
            if (parts.length > 1) {
                this.currentDirectory = '/' + parts.slice(0, -1).join('/');
            } else {
                this.currentDirectory = '/';
            }
            return { output: [] };
        }

        if (path === '.') {
            return { output: [] };
        }

        const targetPath = this.resolvePath(path);
        if (!targetPath) {
            return {
                output: [`cd: ${path}: Aucun fichier ou dossier de ce type`],
                type: 'error'
            };
        }

        const node = this.getNodeAtPath(targetPath);
        if (!node || node.type !== 'directory') {
            return {
                output: [`cd: ${path}: N'est pas un dossier`],
                type: 'error'
            };
        }

        this.currentDirectory = targetPath;
        return { output: [] };
    }

    cmdPwd() {
        return {
            output: [this.currentDirectory]
        };
    }

    cmdMkdir(args) {
        if (args.length === 0) {
            return {
                output: ['mkdir: opérande manquant'],
                type: 'error'
            };
        }

        const dirname = args[0];
        const parentPath = this.currentDirectory;
        const parentNode = this.getNodeAtPath(parentPath);

        if (!parentNode || parentNode.type !== 'directory') {
            return {
                output: ['mkdir: impossible de créer le dossier'],
                type: 'error'
            };
        }

        if (parentNode.contents[dirname]) {
            return {
                output: [`mkdir: impossible de créer le dossier '${dirname}': Le fichier existe`],
                type: 'error'
            };
        }

        parentNode.contents[dirname] = {
            type: 'directory',
            contents: {}
        };

        return { output: [] };
    }

    cmdTouch(args) {
        if (args.length === 0) {
            return {
                output: ['touch: opérande manquant'],
                type: 'error'
            };
        }

        const filename = args[0];
        const parentPath = this.currentDirectory;
        const parentNode = this.getNodeAtPath(parentPath);

        if (!parentNode || parentNode.type !== 'directory') {
            return {
                output: ['touch: impossible de créer le fichier'],
                type: 'error'
            };
        }

        parentNode.contents[filename] = {
            type: 'file',
            content: ''
        };

        return { output: [] };
    }

    cmdCat(args) {
        if (args.length === 0) {
            return {
                output: ['cat: opérande manquant'],
                type: 'error'
            };
        }

        const filename = args[0];
        const filePath = this.resolvePath(filename);
        const fileNode = this.getNodeAtPath(filePath);

        if (!fileNode) {
            return {
                output: [`cat: ${filename}: Aucun fichier ou dossier de ce type`],
                type: 'error'
            };
        }

        if (fileNode.type !== 'file') {
            return {
                output: [`cat: ${filename}: Est un dossier`],
                type: 'error'
            };
        }

        return {
            output: fileNode.content.split('\n')
        };
    }

    cmdEcho(args) {
        return {
            output: [args.join(' ')]
        };
    }

    cmdClear() {
        this.output.innerHTML = '';
        return { output: [] };
    }

    cmdWhoami() {
        return {
            output: ['user']
        };
    }

    cmdDate() {
        const now = new Date();
        return {
            output: [now.toString()]
        };
    }

    cmdUname(args) {
        if (args.includes('-a')) {
            return {
                output: ['Linux terminal-simulator 5.4.0 #1 SMP Mon Jan 1 00:00:00 UTC 2024 x86_64 GNU/Linux']
            };
        }
        return {
            output: ['Linux']
        };
    }

    cmdPs() {
        return {
            output: [
                '  PID TTY          TIME CMD',
                '    1 ?        00:00:00 init',
                '  123 ?        00:00:00 bash',
                '  456 ?        00:00:00 ps'
            ]
        };
    }

    cmdDf() {
        return {
            output: [
                'Sys. de fichiers blocs de 1K  Utilisé Disponible Uti% Monté sur',
                '/dev/sda1            1000000    500000    500000  50% /',
                'tmpfs                  512000         0    512000   0% /tmp'
            ]
        };
    }

    cmdFree() {
        return {
            output: [
                '              total        used        free      shared  buff/cache   available',
                'Mem:         2048000      512000     1024000      128000      512000     1536000',
                'Swap:        1048576           0     1048576'
            ]
        };
    }

    cmdHistory() {
        return {
            output: this.history.map((cmd, index) => `${index + 1}  ${cmd}`)
        };
    }

    navigateHistory(direction) {
        if (this.history.length === 0) return;

        if (direction === 'up') {
            if (this.historyIndex > 0) {
                this.historyIndex--;
                this.input.textContent = this.history[this.historyIndex];
                this.currentCommand = this.input.textContent;
            }
        } else if (direction === 'down') {
            if (this.historyIndex < this.history.length - 1) {
                this.historyIndex++;
                this.input.textContent = this.history[this.historyIndex];
                this.currentCommand = this.input.textContent;
            } else {
                this.historyIndex = this.history.length;
                this.input.textContent = '';
                this.currentCommand = '';
            }
        }

        // Move cursor to end
        setTimeout(() => {
            const range = document.createRange();
            const selection = window.getSelection();
            range.selectNodeContents(this.input);
            range.collapse(false);
            selection.removeAllRanges();
            selection.addRange(range);
        }, 0);
    }

    autoComplete() {
        const currentValue = this.input.textContent;
        const words = currentValue.split(' ');
        const lastWord = words[words.length - 1];

        if (words.length === 1) {
            // Auto-complete commands
            const commands = ['help', 'ls', 'cd', 'pwd', 'mkdir', 'touch', 'cat', 'echo', 'clear', 'whoami', 'date', 'uname', 'ps', 'df', 'free', 'history'];
            const matches = commands.filter(cmd => cmd.startsWith(lastWord));

            if (matches.length === 1) {
                words[words.length - 1] = matches[0];
                this.input.textContent = words.join(' ') + ' ';
                this.currentCommand = this.input.textContent;
            } else if (matches.length > 1) {
                this.addOutputLine(matches.join(' '), 'info');
                this.addNewCommandLine();
            }
        } else {
            // Auto-complete file/directory names
            const parentPath = this.currentDirectory;
            const parentNode = this.getNodeAtPath(parentPath);

            if (parentNode && parentNode.type === 'directory') {
                const items = Object.keys(parentNode.contents);
                const matches = items.filter(item => item.startsWith(lastWord));

                if (matches.length === 1) {
                    words[words.length - 1] = matches[0];
                    const isDir = parentNode.contents[matches[0]].type === 'directory';
                    this.input.textContent = words.join(' ') + (isDir ? '/' : ' ');
                    this.currentCommand = this.input.textContent;
                } else if (matches.length > 1) {
                    this.addOutputLine(matches.join(' '), 'info');
                    this.addNewCommandLine();
                }
            }
        }

        // Move cursor to end
        setTimeout(() => {
            const range = document.createRange();
            const selection = window.getSelection();
            range.selectNodeContents(this.input);
            range.collapse(false);
            selection.removeAllRanges();
            selection.addRange(range);
        }, 0);
    }

    clearScreen() {
        // Garder seulement la ligne de commande actuelle
        const commandLine = this.container.querySelector('.terminal-line:last-child');
        this.output.innerHTML = '';
        if (commandLine) {
            this.output.appendChild(commandLine);
        }
        this.updatePrompt();
    }

    cancelCommand() {
        this.addOutputLine('^C', 'system');
        this.input.textContent = '';
        this.currentCommand = '';
        this.addNewCommandLine();
    }

    resolvePath(path) {
        if (path.startsWith('/')) {
            return path;
        }

        if (path === '~') {
            return '/home/user';
        }

        let currentPath = this.currentDirectory;

        if (path.startsWith('./')) {
            path = path.substring(2);
        }

        const parts = path.split('/').filter(p => p && p !== '.');

        for (const part of parts) {
            if (part === '..') {
                const pathParts = currentPath.split('/').filter(p => p);
                if (pathParts.length > 1) {
                    currentPath = '/' + pathParts.slice(0, -1).join('/');
                } else {
                    currentPath = '/';
                }
            } else {
                currentPath = currentPath === '/' ? `/${part}` : `${currentPath}/${part}`;
            }
        }

        return currentPath;
    }

    getNodeAtPath(path) {
        const parts = path.split('/').filter(p => p);
        let current = this.fileSystem['/'];

        for (const part of parts) {
            if (!current || current.type !== 'directory' || !current.contents[part]) {
                return null;
            }
            current = current.contents[part];
        }

        return current;
    }

    getPromptText() {
        const user = 'user';
        const host = 'terminal-simulator';
        const dir = this.currentDirectory === '/home/user' ? '~' : this.currentDirectory;
        return `${user}@${host}:${dir}$`;
    }

    updatePrompt() {
        const currentPrompt = this.container.querySelector('.terminal-line:last-child .terminal-prompt');
        if (currentPrompt) {
            currentPrompt.textContent = this.getPromptText();
        }
    }

    addOutputLine(text, type = 'output') {
        const line = document.createElement('div');
        line.className = `terminal-line terminal-${type}`;

        if (type === 'command') {
            // Pour les commandes, créer la structure avec prompt
            const promptSpan = document.createElement('span');
            promptSpan.className = 'terminal-prompt';
            promptSpan.textContent = this.getPromptText();

            const textSpan = document.createElement('span');
            textSpan.className = 'terminal-text';
            textSpan.textContent = ' ' + text.replace(this.getPromptText() + ' ', '');

            line.appendChild(promptSpan);
            line.appendChild(textSpan);
        } else {
            // Pour les autres types de sortie
            const textSpan = document.createElement('span');
            textSpan.className = 'terminal-text';
            textSpan.textContent = text;
            line.appendChild(textSpan);
        }

        this.output.appendChild(line);
    }

    scrollToBottom() {
        this.container.scrollTop = this.container.scrollHeight;
    }
}

// Initialisation du simulateur de terminal
document.addEventListener('DOMContentLoaded', function() {
    // Attendre que le DOM soit chargé
    setTimeout(() => {
        const terminalContainer = document.querySelector('.terminal-simulator-container');
        if (terminalContainer) {
            // Ajouter un ID au conteneur pour l'initialisation
            terminalContainer.id = 'terminal-simulator';
            new TerminalSimulator('terminal-simulator');
        }
    }, 100);
});