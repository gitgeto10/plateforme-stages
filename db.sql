/*modofier ce colonne*/
ALTER TABLE `offer`
CHANGE COLUMN `date_off` `date_debut` DATE;


/*ajouter ces colums dans db */
ALTER TABLE offer
  ADD COLUMN titre varchar(255) DEFAULT NULL AFTER id_off;
  ADD COLUMN filiere        varchar(255) DEFAULT NULL,
  ADD COLUMN competences    text         DEFAULT NULL,
  ADD COLUMN adresse        varchar(255) DEFAULT NULL,
  ADD COLUMN remuneration   varchar(255) DEFAULT NULL,
  ADD COLUMN nombre_places  int          DEFAULT NULL,
  ADD COLUMN type_stage     varchar(255) DEFAULT NULL;
