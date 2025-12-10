package com.stageplatform.service.admin;

import com.stageplatform.dto.admin.*;

import com.stageplatform.controller.dto.AccountStatisticsDTO;
import com.stageplatform.model.Account;
import com.stageplatform.model.Domain;
import com.stageplatform.model.Role;
import com.stageplatform.model.User;
import com.stageplatform.repository.account.AccountRepository;
import com.stageplatform.repository.candidature.ApplicationRepository;
import com.stageplatform.repository.auth.UserRepository;
import com.stageplatform.repository.domain.DomainRepository;
import com.stageplatform.repository.offer.OfferRepository;
import com.stageplatform.repository.role.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminAccountService {

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private DomainRepository domainRepository;

    @Autowired
    private OfferRepository offerRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // ========== MÉTHODES EXISTANTES ==========

    public List<AccountListDTO> getAllAccounts() {
        return accountRepository.findAll().stream()
            .map(this::convertToAccountListDTO)
            .collect(Collectors.toList());
    }

    public List<AccountListDTO> getActiveAccounts() {
        return accountRepository.findByActiveTrue().stream()
            .map(this::convertToAccountListDTO)
            .collect(Collectors.toList());
    }

    public List<AccountListDTO> getAccountsByRole(String roleName) {
        return accountRepository.findByRoleName(roleName).stream()
            .map(this::convertToAccountListDTO)
            .collect(Collectors.toList());
    }

    public AccountStatisticsDTO getStatistics() {
        long total = accountRepository.count();
        long active = accountRepository.findByActiveTrue().size();
        
        long students = accountRepository.findByRoleName("ETUDIANT").size();
        long companies = accountRepository.findByRoleName("ENTREPRISE").size();
        long admins = accountRepository.findByRoleName("ADMIN").size();

        return new AccountStatisticsDTO(total, active, students, companies, admins);
    }

    // ✅ CONVERSION COMPLÈTE avec TOUS les champs
    private AccountListDTO convertToAccountListDTO(Account account) {
        User user = account.getUser();
        
        // Extraire les valeurs dans des variables pour plus de clarté
        Long id = account.getId();
        String login = account.getLogin();
        String email = user != null ? user.getEmailAddress() : null;
        String roleName = account.getRole() != null ? account.getRole().getName() : null;
        Long roleId = account.getRole() != null ? account.getRole().getId() : null;
        Long domainId = account.getDomain() != null ? account.getDomain().getId() : null;
        Boolean active = account.isActive();
        String userName = user != null ? user.getName() : null;
        String userEmail = user != null ? user.getEmailAddress() : null;
        String diplomat = user != null ? user.getDiplomat() : null;
        String phoneNumber = user != null ? user.getPhoneNumber() : null;
        String city = user != null ? user.getCity() : null;
        
        return new AccountListDTO(
            id,
            login,
            email,
            roleName,
            roleId,
            domainId,
            active,
            userName,
            userEmail,
            diplomat,
            phoneNumber,
            city
        );
    }

    // ========== CRÉATION UTILISATEUR AVEC TOUS LES CHAMPS ==========

    @Transactional
    public SimpleAccountDto createUserWithAccount(CreateUserDto dto) {
        System.out.println("🔵 [AdminAccountService] Création utilisateur");
        System.out.println("📥 Données reçues:");
        System.out.println("   - name: " + dto.getName());
        System.out.println("   - email: " + dto.getEmail());
        System.out.println("   - login: " + dto.getLogin());
        System.out.println("   - role (string): " + dto.getRole());
        System.out.println("   - roleId (Long): " + dto.getRoleId());
        System.out.println("   - domainId: " + dto.getDomainId());
        System.out.println("   - diplomat: " + dto.getDiplomat());
        System.out.println("   - phoneNumber: " + dto.getPhoneNumber());
        System.out.println("   - city: " + dto.getCity());
        
        // ✅ Chercher le rôle par ID (priorité) ou par nom (fallback)
        Role role;
        if (dto.getRoleId() != null) {
            System.out.println("🔍 Recherche du rôle par ID: " + dto.getRoleId());
            role = roleRepository.findById(dto.getRoleId())
                .orElseThrow(() -> new RuntimeException("Rôle non trouvé avec l'ID: " + dto.getRoleId()));
        } else if (dto.getRole() != null && !dto.getRole().trim().isEmpty()) {
            System.out.println("🔍 Recherche du rôle par nom: " + dto.getRole());
            String roleName = dto.getRole().startsWith("ROLE_") ? dto.getRole() : "ROLE_" + dto.getRole().toUpperCase();
            role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Rôle non trouvé: " + dto.getRole()));
        } else {
            throw new RuntimeException("Aucun rôle spécifié (role et roleId sont null)");
        }

        System.out.println("✅ Rôle trouvé: " + role.getName() + " (ID: " + role.getId() + ")");

        // Vérifier email unique
        if (userRepository.existsByEmailAddress(dto.getEmail())) {
            throw new RuntimeException("Un utilisateur avec cet email existe déjà");
        }

        // Déterminer le login
        String login = dto.getLogin() != null && !dto.getLogin().trim().isEmpty() 
            ? dto.getLogin() 
            : dto.getEmail();
            
        if (accountRepository.existsByLogin(login)) {
            throw new RuntimeException("Ce login est déjà utilisé");
        }

        // Validation entreprise
        String roleNameUpper = role.getName().replace("ROLE_", "");
        if ("ENTREPRISE".equals(roleNameUpper)) {
            if (dto.getDiplomat() == null || dto.getDiplomat().trim().isEmpty()) {
                throw new RuntimeException("Le nom de l'entreprise est obligatoire pour les comptes entreprise");
            }
        }

        // ✅ CRÉATION USER avec TOUS les champs
        User user = new User();
        user.setName(dto.getName());
        user.setEmailAddress(dto.getEmail());
        user.setPhoneNumber(dto.getPhoneNumber() != null ? dto.getPhoneNumber() : "");
        user.setCity(dto.getCity() != null ? dto.getCity() : "");
        
        // Diplomat
        if (dto.getDiplomat() != null && !dto.getDiplomat().trim().isEmpty()) {
            user.setDiplomat(dto.getDiplomat());
        } else if ("ENTREPRISE".equals(roleNameUpper)) {
            user.setDiplomat(dto.getName());
        } else {
            user.setDiplomat("");
        }
        
        System.out.println("💾 Sauvegarde User: " + user.getName() + ", email: " + user.getEmailAddress() + 
                          ", diplomat: " + user.getDiplomat() + ", phone: " + user.getPhoneNumber() + 
                          ", city: " + user.getCity());
        
        user = userRepository.save(user);
        System.out.println("✅ User sauvegardé avec ID: " + user.getId());

        // ✅ CRÉATION ACCOUNT
        Account account = new Account();
        account.setLogin(login);
        account.setPassword(passwordEncoder.encode(dto.getPassword()));
        account.setRole(role);
        account.setActive(true);
        account.setUser(user);
        
        // ✅ DOMAIN (si fourni)
        if (dto.getDomainId() != null) {
            Domain domain = domainRepository.findById(dto.getDomainId())
                .orElseThrow(() -> new RuntimeException("Domaine non trouvé: " + dto.getDomainId()));
            account.setDomain(domain);
            System.out.println("✅ Domaine assigné: " + domain.getName());
        } else {
            System.out.println("ℹ️ Aucun domaine assigné (domain_id = NULL)");
        }
        
        account = accountRepository.save(account);
        
        System.out.println("✅ Compte créé avec succès - ID: " + account.getId());

        return mapToSimpleAccountDto(account);
    }

    // ========== MISE À JOUR UTILISATEUR AVEC TOUS LES CHAMPS ==========

    @Transactional
    public SimpleAccountDto updateUser(Long id, UpdateUserDto dto) {
        System.out.println("🔵 [AdminAccountService] Mise à jour utilisateur ID: " + id);
        System.out.println("📥 Données reçues:");
        System.out.println("   - name: " + dto.getName());
        System.out.println("   - email: " + dto.getEmail());
        System.out.println("   - login: " + dto.getLogin());
        System.out.println("   - role (string): " + dto.getRole());
        System.out.println("   - roleId (Long): " + dto.getRoleId());
        System.out.println("   - domainId: " + dto.getDomainId());
        System.out.println("   - diplomat: " + dto.getDiplomat());
        System.out.println("   - phoneNumber: " + dto.getPhoneNumber());
        System.out.println("   - city: " + dto.getCity());
        System.out.println("   - active: " + dto.getActive());
        
        Account account = accountRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Compte non trouvé"));

        User user = account.getUser();
        if (user == null) {
            throw new RuntimeException("Utilisateur non trouvé pour ce compte");
        }

        System.out.println("📋 Données actuelles:");
        System.out.println("   - User: " + user.getName());
        System.out.println("   - Email: " + user.getEmailAddress());
        System.out.println("   - Diplomat: " + user.getDiplomat());
        System.out.println("   - Phone: " + user.getPhoneNumber());
        System.out.println("   - City: " + user.getCity());
        System.out.println("   - Role: " + account.getRole().getName() + " (ID: " + account.getRole().getId() + ")");
        System.out.println("   - Domain: " + (account.getDomain() != null ? account.getDomain().getName() : "NULL"));

        // ✅ Email
        if (dto.getEmail() != null && !dto.getEmail().equals(user.getEmailAddress())) {
            if (userRepository.existsByEmailAddress(dto.getEmail())) {
                throw new RuntimeException("Cet email est déjà utilisé");
            }
            user.setEmailAddress(dto.getEmail());
            System.out.println("📧 Email mis à jour: " + dto.getEmail());
            
            // Si le login était l'ancien email, mettre à jour aussi
            if (account.getLogin().equals(user.getEmailAddress())) {
                account.setLogin(dto.getEmail());
            }
        }

        // ✅ Login
        if (dto.getLogin() != null && !dto.getLogin().equals(account.getLogin())) {
            if (accountRepository.existsByLogin(dto.getLogin())) {
                throw new RuntimeException("Ce login est déjà utilisé");
            }
            account.setLogin(dto.getLogin());
            System.out.println("🔑 Login mis à jour: " + dto.getLogin());
        }
        
        // ✅ Mot de passe (seulement si fourni)
        if (dto.getPassword() != null && !dto.getPassword().trim().isEmpty()) {
            account.setPassword(passwordEncoder.encode(dto.getPassword()));
            System.out.println("🔒 Mot de passe mis à jour");
        }
        
        // ✅ Statut actif
        if (dto.getActive() != null) {
            account.setActive(dto.getActive());
            System.out.println("✅ Statut actif: " + dto.getActive());
        }
        
        // ✅ Rôle - Utiliser roleId si disponible
        if (dto.getRoleId() != null) {
            Role newRole = roleRepository.findById(dto.getRoleId())
                .orElseThrow(() -> new RuntimeException("Rôle non trouvé avec l'ID: " + dto.getRoleId()));
            
            if (!newRole.getId().equals(account.getRole().getId())) {
                account.setRole(newRole);
                System.out.println("🎭 Rôle mis à jour: " + newRole.getName() + " (ID: " + newRole.getId() + ")");

                String roleNameUpper = newRole.getName().replace("ROLE_", "");
                if ("ENTREPRISE".equals(roleNameUpper) && 
                    (user.getDiplomat() == null || user.getDiplomat().trim().isEmpty()) &&
                    (dto.getDiplomat() == null || dto.getDiplomat().trim().isEmpty())) {
                    throw new RuntimeException("Le nom de l'entreprise est obligatoire pour les comptes entreprise");
                }
            }
        } else if (dto.getRole() != null && !dto.getRole().equals(account.getRole().getName())) {
            String roleName = dto.getRole().startsWith("ROLE_") ? dto.getRole() : "ROLE_" + dto.getRole().toUpperCase();
            Role newRole = roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Rôle non trouvé: " + dto.getRole()));
            account.setRole(newRole);
            System.out.println("🎭 Rôle mis à jour: " + dto.getRole());

            String roleNameUpper = newRole.getName().replace("ROLE_", "");
            if ("ENTREPRISE".equals(roleNameUpper) && 
                (user.getDiplomat() == null || user.getDiplomat().trim().isEmpty()) &&
                (dto.getDiplomat() == null || dto.getDiplomat().trim().isEmpty())) {
                throw new RuntimeException("Le nom de l'entreprise est obligatoire pour les comptes entreprise");
            }
        }

        // ✅ Nom
        if (dto.getName() != null && !dto.getName().trim().isEmpty()) {
            user.setName(dto.getName());
            System.out.println("👤 Nom mis à jour: " + dto.getName());
        }
        
        // ✅ Diplomat (TOUJOURS mettre à jour, même si vide)
        if (dto.getDiplomat() != null) {
            user.setDiplomat(dto.getDiplomat());
            System.out.println("🏢 Diplomat mis à jour: " + dto.getDiplomat());
        }

        // ✅ Téléphone
        if (dto.getPhoneNumber() != null) {
            user.setPhoneNumber(dto.getPhoneNumber());
            System.out.println("📱 Téléphone mis à jour: " + dto.getPhoneNumber());
        }

        // ✅ Ville
        if (dto.getCity() != null) {
            user.setCity(dto.getCity());
            System.out.println("🏙️ Ville mise à jour: " + dto.getCity());
        }

        // ✅ Domaine
        if (dto.getDomainId() != null) {
            Domain domain = domainRepository.findById(dto.getDomainId())
                .orElseThrow(() -> new RuntimeException("Domaine non trouvé: " + dto.getDomainId()));
            account.setDomain(domain);
            System.out.println("🌐 Domaine mis à jour: " + domain.getName());
        }

        // ✅ Sauvegarde
        userRepository.save(user);
        accountRepository.save(account);

        System.out.println("✅ Mise à jour terminée avec succès");

        return mapToSimpleAccountDto(account);
    }

    // ========== SUPPRESSION ==========

    @Transactional
    public void deleteUser(Long id) {
        Account account = accountRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Compte non trouvé"));

        if (account.getRole() != null && "ADMIN".equals(account.getRole().getName())) {
            long adminCount = accountRepository.findByRoleName("ADMIN").size();
            if (adminCount <= 1) {
                throw new RuntimeException("Impossible de supprimer le dernier administrateur");
            }
        }

        User user = account.getUser();
        accountRepository.delete(account);
        
        if (user != null) {
            userRepository.delete(user);
        }
    }

    // ========== LISTE ENTREPRISES ==========

    public List<EnterpriseAdminDto> getAllEnterprises() {
        List<Account> enterpriseAccounts = accountRepository.findByRoleName("ENTREPRISE");
        
        return enterpriseAccounts.stream()
            .map(account -> {
                User user = account.getUser();
                if (user == null) return null;

                long nombreOffres = offerRepository.countByCreatorId(account.getId());
                
                long nombreCandidatures = offerRepository.findByCreatorId(account.getId()).stream()
                    .mapToLong(offer -> applicationRepository.countByOfferId(offer.getId_off()))
                    .sum();

                String nomEntreprise = user.getDiplomat() != null && !user.getDiplomat().isEmpty() 
                    ? user.getDiplomat() 
                    : user.getName();

                String email = user.getEmailAddress();

                return new EnterpriseAdminDto(
                    account.getId(),
                    nomEntreprise,
                    email,
                    account.isActive(),
                    nombreOffres,
                    nombreCandidatures
                );
            })
            .filter(dto -> dto != null)
            .collect(Collectors.toList());
    }

    // ========== LISTE OFFRES ==========

    public List<OfferAdminDto> getAllOffers() {
        return offerRepository.findAll().stream()
            .map(offer -> {
                String entreprise = "N/A";
                if (offer.getCreator() != null && offer.getCreator().getUser() != null) {
                    User creatorUser = offer.getCreator().getUser();
                    entreprise = creatorUser.getDiplomat() != null && !creatorUser.getDiplomat().isEmpty()
                        ? creatorUser.getDiplomat()
                        : creatorUser.getName();
                }

                String domaineName = offer.getDomain() != null ? offer.getDomain().getName() : "N/A";
                
                LocalDateTime createdAt;
                if (offer.getDateOff() != null) {
                    try {
                        java.sql.Date sqlDate = (java.sql.Date) offer.getDateOff();
                        createdAt = sqlDate.toLocalDate().atStartOfDay();
                    } catch (ClassCastException e) {
                        createdAt = offer.getDateOff().toInstant()
                            .atZone(java.time.ZoneId.systemDefault())
                            .toLocalDateTime();
                    }
                } else {
                    createdAt = LocalDateTime.now();
                }

                long nombreCandidatures = applicationRepository.countByOfferId(offer.getId_off());

                return new OfferAdminDto(
                    offer.getId_off(),
                    offer.getTitre(),
                    entreprise,
                    domaineName,
                    offer.getVille(),
                    offer.getDuree(),
                    createdAt,
                    nombreCandidatures
                );
            })
            .collect(Collectors.toList());
    }

    // ========== MAPPING DTO ==========

    private SimpleAccountDto mapToSimpleAccountDto(Account account) {
        User user = account.getUser();
        String email = user != null ? user.getEmailAddress() : null;
        
        return new SimpleAccountDto(
            account.getId(),
            account.getLogin(),
            email, 
            account.getRole() != null ? account.getRole().getName() : null,
            account.isActive(),
            user != null ? user.getName() : null,
            email,
            user != null ? user.getDiplomat() : null,
            user != null ? user.getPhoneNumber() : null,
            user != null ? user.getCity() : null
        );
    }
}