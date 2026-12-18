# The Chronic Cannabis Website

The Chronic Cannabis web site is a single page site that must be deployed out to 
the web site using ssh.

The site is hosted on a remote server. Credentials should be set up for remote deployment.
The deafult is:

ssh www2

... this should provide access to the remote server. Issue:

su tsimpson

... to operate as the tsimpson user on the remote machine.


## Development

Local development can be done and tested and then when we have a version to test we 
deploy it to the remote server in the "dev" directory. 

ssh www2
su - tsimpson
cd github/chroniccc
git pull


Log in to the remote server:
sh 

