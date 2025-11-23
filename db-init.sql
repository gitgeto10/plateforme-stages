-- Script d'initialisation pour plateforme-stages
-- A exécuter sur la base `platformestage`

-- 1) Rôles
INSERT INTO role (id_role, name) VALUES
  (1, 'ETUDIANT'),
  (2, 'ADMIN'),
  (3, 'ENTREPRISE')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 2) Domaines
-- Domaine Informatique existant ou créé avec id = 2
INSERT INTO domain (id, name, description, password) VALUES
  (2, 'Informatique', 'Stages en IT', NULL)
ON DUPLICATE KEY UPDATE name = VALUES(name), description = VALUES(description);

-- Domaines supplémentaires (ids auto-générés)
INSERT INTO domain (name, description, password) VALUES
  ('Finance', 'Stages en Finance', NULL),
  ('Marketing', 'Stages en Marketing', NULL),
  ('Ressources Humaines', 'Stages en RH', NULL);

-- 3) Comptes de test (un étudiant et une entreprise)
-- ATTENTION : les mots de passe ici sont en clair ; si tu utilises BCrypt, crée plutôt les comptes via l\'API /auth/register.
-- Ces inserts sont optionnels et peuvent être adaptés ou supprimés.

-- Exemple d'utilisateur étudiant
-- INSERT INTO user (name, city, diplomat, email_address, phone_number)
-- VALUES ('Etudiant Test', 'Casablanca', 'Licence', 'etudiant@test.com', '0600000000');
-- SET @student_user_id = LAST_INSERT_ID();

-- Exemple d'utilisateur entreprise
-- INSERT INTO user (name, city, diplomat, email_address, phone_number)
-- VALUES ('Entreprise Test', 'Casablanca', 'Responsable stages', 'entreprise@test.com', '0600000001');
-- SET @entreprise_user_id = LAST_INSERT_ID();

-- NOTE : pour les comptes, il est préférable de passer par l\'API /auth/register
-- afin de bénéficier du chiffrement de mot de passe via PasswordEncoder.
