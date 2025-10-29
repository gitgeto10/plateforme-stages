/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 */
package com.stageplatform;
/**
 *
 * @author dell
 */
import org.hibernate.SessionFactory;
import org.hibernate.boot.MetadataSources;
import org.hibernate.boot.registry.StandardServiceRegistry;
import org.hibernate.boot.registry.StandardServiceRegistryBuilder;

public class PlateformeStages {

    public static void main(String[] args) {
        // Création du registre de services
        StandardServiceRegistry registry = new StandardServiceRegistryBuilder()
                .configure("hibernate.cfg.xml") // charge le fichier de configuration
                .build();

        try {
            // Construction de la SessionFactory
            SessionFactory sessionFactory = new MetadataSources(registry)
                    .buildMetadata()
                    .buildSessionFactory();

            System.out.println("Base de données générée avec succès !");
            sessionFactory.close();

        } catch (Exception e) {
            e.printStackTrace();
            System.out.println("Erreur lors de la génération de la base !");
        } finally {
            StandardServiceRegistryBuilder.destroy(registry);
        }
    }
}