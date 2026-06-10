#!/bin/bash
# Fix MongoDB service start issue

echo "Fixing MongoDB permissions..."

# Fix log directory permissions and remove corrupted log file
sudo chown mongodb:mongodb /var/log/mongodb/
sudo chmod 755 /var/log/mongodb/
sudo rm -f /var/log/mongodb/mongod.log

# Fix data directory permissions
sudo chown -R mongodb:mongodb /var/lib/mongodb
sudo chmod 755 /var/lib/mongodb

echo "Starting MongoDB service..."
sudo systemctl start mongod

echo "Checking MongoDB status..."
sudo systemctl status mongod

echo "Done!"
