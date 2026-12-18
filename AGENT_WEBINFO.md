# The Chronic Cannabis Website

The Chronic Cannabis web site is a single page site that must be deployed out to 
the web site using ssh.

The site information is stored as a static set of files in the "www" folder in the repo.

The site is hosted on a remote server. Credentials should be set up for remote deployment.

## Development

Local development can be done and tested and then when we have a version to test we 
deploy it to the remote server in the "dev" directory. 

To test on the development site for the remote server:

ssh www2
su - tsimpson
cd github/chroniccc
git pull
sudo cp -R www/index.html /var/www/sites/chroniccc/dev/
sudo chown caddy:webedit /var/www/sites/chroniccc/dev/index.html 
sudo systemctl reload caddy

## Production

To deploy to production, we simply use a different directory:

ssh www2
su - tsimpson
cd github/chroniccc
git pull
sudo cp -R www/index.html /var/www/sites/chroniccc/www/
sudo chown caddy:webedit /var/www/sites/chroniccc/www/index.html 
sudo systemctl reload caddy


