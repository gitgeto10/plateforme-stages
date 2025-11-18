-- ===================================================
-- Script to create test users for plateforme-stages
-- ===================================================

USE platformestage;

-- First, insert roles if they don't exist
INSERT INTO role (name) VALUES ('ADMIN') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO role (name) VALUES ('ETUDIANT') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO role (name) VALUES ('ENTREPRISE') ON DUPLICATE KEY UPDATE name=name;

-- Insert domains (if needed)
INSERT INTO domain (name, description, password) 
VALUES ('Informatique', 'Domaine des technologies de l\'information', 'info123') 
ON DUPLICATE KEY UPDATE description=VALUES(description);

INSERT INTO domain (name, description, password) 
VALUES ('Commerce', 'Domaine du commerce et marketing', 'commerce123') 
ON DUPLICATE KEY UPDATE description=VALUES(description);

INSERT INTO domain (name, description, password) 
VALUES ('Gestion', 'Domaine de la gestion et administration', 'gestion123') 
ON DUPLICATE KEY UPDATE description=VALUES(description);

-- Insert test users
-- Admin User
INSERT INTO user (name, phone_number, email_address, diplomat, city)
VALUES ('Admin Test', '0612345678', 'admin@test.com', 'Master Administration', 'Casablanca');

-- Etudiant User
INSERT INTO user (name, phone_number, email_address, diplomat, city)
VALUES ('Etudiant Test', '0623456789', 'etudiant@test.com', 'Licence Informatique', 'Rabat');

-- Entreprise User
INSERT INTO user (name, phone_number, email_address, diplomat, city)
VALUES ('Entreprise Test', '0634567890', 'entreprise@test.com', 'MBA', 'Marrakech');

-- Insert accounts (login/password) for each user
-- Password is 'password123' for all users (stored as plain text for testing)

-- Admin account
INSERT INTO account (login, password, user_id, role_id, domain_id)
SELECT 'admin@test.com', 'password123', u.id, r.id_role, d.id
FROM user u, role r, domain d
WHERE u.email_address = 'admin@test.com' 
AND r.name = 'ADMIN' 
AND d.name = 'Informatique'
LIMIT 1;

-- Etudiant account
INSERT INTO account (login, password, user_id, role_id, domain_id)
SELECT 'etudiant@test.com', 'password123', u.id, r.id_role, d.id
FROM user u, role r, domain d
WHERE u.email_address = 'etudiant@test.com' 
AND r.name = 'ETUDIANT' 
AND d.name = 'Informatique'
LIMIT 1;

-- Entreprise account
INSERT INTO account (login, password, user_id, role_id, domain_id)
SELECT 'entreprise@test.com', 'password123', u.id, r.id_role, d.id
FROM user u, role r, domain d
WHERE u.email_address = 'entreprise@test.com' 
AND r.name = 'ENTREPRISE' 
AND d.name = 'Commerce'
LIMIT 1;

-- Display the created accounts
SELECT 
    a.id_acc,
    a.login,
    a.password,
    u.name as user_name,
    r.name as role_name,
    d.name as domain_name
FROM account a
JOIN user u ON a.user_id = u.id
JOIN role r ON a.role_id = r.id_role
LEFT JOIN domain d ON a.domain_id = d.id
WHERE a.login IN ('admin@test.com', 'etudiant@test.com', 'entreprise@test.com');
