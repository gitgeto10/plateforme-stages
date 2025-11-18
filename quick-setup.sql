USE platformestage;

-- Clean up any existing test data (optional)
DELETE FROM account WHERE login IN ('admin@test.com', 'etudiant@test.com', 'entreprise@test.com');
DELETE FROM user WHERE email_address IN ('admin@test.com', 'etudiant@test.com', 'entreprise@test.com');

-- Insert roles
INSERT IGNORE INTO role (name) VALUES ('ADMIN');
INSERT IGNORE INTO role (name) VALUES ('ETUDIANT');
INSERT IGNORE INTO role (name) VALUES ('ENTREPRISE');

-- Insert domains
INSERT IGNORE INTO domain (name, description, password) VALUES ('Informatique', 'Technologies de l\'information', 'info123');
INSERT IGNORE INTO domain (name, description, password) VALUES ('Commerce', 'Commerce et marketing', 'commerce123');

-- Insert test users
INSERT INTO user (name, phone_number, email_address, diplomat, city) VALUES 
('Admin Test', '0612345678', 'admin@test.com', 'Master Administration', 'Casablanca'),
('Etudiant Test', '0623456789', 'etudiant@test.com', 'Licence Informatique', 'Rabat'),
('Entreprise Test', '0634567890', 'entreprise@test.com', 'MBA', 'Marrakech');

-- Insert accounts with proper IDs
INSERT INTO account (login, password, user_id, role_id, domain_id)
SELECT 'admin@test.com', 'password123', 
    (SELECT id FROM user WHERE email_address = 'admin@test.com'),
    (SELECT id_role FROM role WHERE name = 'ADMIN'),
    (SELECT id FROM domain WHERE name = 'Informatique');

INSERT INTO account (login, password, user_id, role_id, domain_id)
SELECT 'etudiant@test.com', 'password123',
    (SELECT id FROM user WHERE email_address = 'etudiant@test.com'),
    (SELECT id_role FROM role WHERE name = 'ETUDIANT'),
    (SELECT id FROM domain WHERE name = 'Informatique');

INSERT INTO account (login, password, user_id, role_id, domain_id)
SELECT 'entreprise@test.com', 'password123',
    (SELECT id FROM user WHERE email_address = 'entreprise@test.com'),
    (SELECT id_role FROM role WHERE name = 'ENTREPRISE'),
    (SELECT id FROM domain WHERE name = 'Commerce');

-- Verify the accounts were created
SELECT a.login, u.name, r.name as role, d.name as domain 
FROM account a 
JOIN user u ON a.user_id = u.id 
JOIN role r ON a.role_id = r.id_role 
LEFT JOIN domain d ON a.domain_id = d.id
WHERE a.login IN ('admin@test.com', 'etudiant@test.com', 'entreprise@test.com');
