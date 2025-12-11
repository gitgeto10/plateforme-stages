@echo off
REM Fichier: deploy.bat (à la racine)

echo ========================================
echo   DEPLOIEMENT PLATEFORME DE STAGES
echo ========================================
echo.
echo Configuration MySQL:
echo   - User: root
echo   - Password: (vide)
echo   - Database: platformestage
echo.

echo [1/4] Arret des conteneurs existants...
docker-compose down
echo.

echo [2/4] Nettoyage des volumes (optionnel)...
REM Decommentez la ligne suivante pour supprimer la base de donnees
REM docker volume rm plateforme-stages_mysql_data
echo.

echo [3/4] Construction des images...
docker-compose build
echo.

echo [4/4] Demarrage des conteneurs...
docker-compose up -d
echo.

echo [5/5] Verification du statut...
timeout /t 10 /nobreak >nul
docker-compose ps
echo.

echo ========================================
echo   DEPLOIEMENT TERMINE !
echo ========================================
echo.
echo Frontend : http://localhost
echo Backend  : http://localhost:8080
echo Database : localhost:3306
echo   - User: root
echo   - Password: (vide)
echo   - Database: platformestage
echo.
echo Commandes utiles:
echo   - Voir les logs       : docker-compose logs -f
echo   - Logs backend        : docker-compose logs -f backend
echo   - Logs base de donnees: docker-compose logs -f mysql
echo   - Arreter             : docker-compose down
echo   - Redemarrer          : docker-compose restart
echo.
pause