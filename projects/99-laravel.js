projects.push(

{
    client: 'Laravel',
    action: 'Hello World',
    demonstrates: [],
    screenshots: ['4-Next.png'],
    screen: '',
    summary: ``,
    requirements: ``,
    scrollSpy: [
        { 
            head: 'Install Composer', 
            steps: [
                `Install Composer
                <ol>
                    <li>cd ~</li>
                    <li>mkdir laravel</li>
                    <li>cd laravel</li>
                    <li>php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"</li>
                    <li>l</li>
                    <li>HASH="$(wget -q -O - https://composer.github.io/installer.sig)"</li>
                    <li>l</li>
                    <li>php -r "if (hash_file('SHA384', 'composer-setup.php') === '$HASH') { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); } echo PHP_EOL;"</li>
                    <li>sudo php composer-setup.php --install-dir=/usr/local/bin --filename=composer</li>
                    <li>l</li>
                    <li>composer --version</li>
                    
                </ol>
                `,

                `Create Laravel Project
                <ol>
                    <li>composer create-project laravel/laravel hello-world-api</li>
                </ol>
                `
            ] 
        },
        { head: 'Step 2', steps: [] },
        { head: 'Step 3', steps: [] },
    ]
},

);
