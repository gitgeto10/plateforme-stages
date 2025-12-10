package com.stageplatform.service.user;

import com.stageplatform.model.User;
import java.util.List;
import java.util.Optional;

public interface UserService {
    
    /**
     * Récupère tous les utilisateurs de la base de données
     * @return List de tous les User
     */
    List<User> getAllUsers();
    
    /**
     * Récupère un utilisateur par son ID
     * @param id L'ID de l'utilisateur
     * @return Optional contenant l'utilisateur ou vide
     */
    Optional<User> getUserById(Long id);
    
    /**
     * Récupère les utilisateurs par rôle
     * @param roleName Le nom du rôle
     * @return List des utilisateurs avec ce rôle
     */
    List<User> getUsersByRole(String roleName);
    
    /**
     * Compte le nombre total d'utilisateurs
     * @return Le nombre d'utilisateurs
     */
    long countUsers();
}
