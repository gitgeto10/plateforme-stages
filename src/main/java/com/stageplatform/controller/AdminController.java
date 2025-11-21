package com.stageplatform.controller;

import com.stageplatform.controller.dto.CreateUserDto;
import com.stageplatform.controller.dto.EnterpriseAdminDto;
import com.stageplatform.controller.dto.EnterpriseAdminDto.ContactDto;
import com.stageplatform.controller.dto.OfferAdminDto;
import com.stageplatform.controller.dto.UpdateUserDto;
import com.stageplatform.model.Account;
import com.stageplatform.model.Offer;
import com.stageplatform.repository.AccountRepository;
import com.stageplatform.repository.ApplicationRepository;
import com.stageplatform.repository.OfferRepository;
import com.stageplatform.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private OfferRepository offerRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private AccountRepository accountRepository;

    @GetMapping("/utilisateurs")
    public ResponseEntity<List<SimpleAccountDto>> getAllUsers(@RequestParam(name = "role", required = false) String role) {
        try {
            List<Account> accounts = (role != null && !role.isEmpty())
                    ? adminService.getAccountsByRole(role)
                    : adminService.getAllAccounts();

            List<SimpleAccountDto> dtoList = accounts.stream()
                    .map(SimpleAccountDto::fromAccount)
                    .collect(Collectors.toList());

            return ResponseEntity.ok(dtoList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/utilisateurs")
    public ResponseEntity<SimpleAccountDto> createUser(@RequestBody CreateUserDto dto) {
        Account acc = adminService.createUserWithAccount(
                dto.getName(),
                dto.getPhone(),
                dto.getEmail(),
                dto.getCity(),
                dto.getDiplomat(),
                dto.getLogin(),
                dto.getPassword(),
                dto.getRole()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(SimpleAccountDto.fromAccount(acc));
    }

    @PutMapping("/utilisateurs/{id}")
    public ResponseEntity<SimpleAccountDto> updateUser(@PathVariable Long id, @RequestBody UpdateUserDto dto) {
        Account acc = adminService.updateAccount(
                id,
                dto.getName(),
                dto.getPhone(),
                dto.getEmail(),
                dto.getCity(),
                dto.getDiplomat()
        );
        return ResponseEntity.ok(SimpleAccountDto.fromAccount(acc));
    }

    @DeleteMapping("/utilisateurs/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        adminService.deleteAccount(id);
        return ResponseEntity.noContent().build();
    }

    // --- Offres (Admin) ---

    @GetMapping("/offres")
    public ResponseEntity<List<OfferAdminDto>> getAllOffers() {
        List<Offer> offers = offerRepository.findAll();
        List<OfferAdminDto> dtos = offers.stream().map(offer -> {
            OfferAdminDto dto = new OfferAdminDto();
            dto.setId(offer.getId_off());

            String titre = "Offre " + offer.getId_off();
            dto.setTitre(titre);

            dto.setDescription(offer.getDescription());
            dto.setVille(offer.getVille());
            dto.setDuree(offer.getDuree());

            String filiere = offer.getDomain() != null ? offer.getDomain().getName() : "";
            dto.setFiliere(filiere);

            String entrepriseNom = offer.getCreator() != null && offer.getCreator().getUser() != null
                    ? offer.getCreator().getUser().getName()
                    : "Entreprise";
            dto.setEntrepriseNom(entrepriseNom);

            dto.setDateDebut(offer.getDateOff() != null ? offer.getDateOff().toString() : "");
            dto.setDateCreation(offer.getDateOff() != null ? offer.getDateOff().toString() : "");

            long nb = applicationRepository.countByOfferId(offer.getId_off());
            dto.setNombreCandidatures((int) nb);

            dto.setStatut("Actif");
            return dto;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(dtos);
    }

    @DeleteMapping("/offres/{id}")
    public ResponseEntity<Void> deleteOffer(@PathVariable Long id) {
        offerRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // --- Entreprises (Admin) ---

    @GetMapping("/entreprises")
    public ResponseEntity<List<EnterpriseAdminDto>> getAllEnterprises() {
        List<Account> enterprises = accountRepository.findByRole_Name("ENTREPRISE");

        List<EnterpriseAdminDto> dtos = enterprises.stream().map(acc -> {
            EnterpriseAdminDto dto = new EnterpriseAdminDto();
            dto.setId(acc.getId_acc());

            String nomEntreprise = acc.getUser() != null && acc.getUser().getDiplomat() != null
                    ? acc.getUser().getDiplomat()
                    : (acc.getUser() != null ? acc.getUser().getName() : acc.getLogin());
            dto.setNomEntreprise(nomEntreprise);

            String secteur = acc.getDomain() != null ? acc.getDomain().getName() : "";
            dto.setSecteurActivite(secteur);

            ContactDto contact = new ContactDto();
            String fullName = acc.getUser() != null ? acc.getUser().getName() : "";
            String[] parts = fullName.split(" ", 2);
            contact.setPrenom(parts.length > 0 ? parts[0] : "");
            contact.setNom(parts.length > 1 ? parts[1] : "");
            contact.setEmail(acc.getUser() != null ? acc.getUser().getEmailAddress() : acc.getLogin());
            contact.setTelephone(acc.getUser() != null ? acc.getUser().getPhoneNumber() : "");
            dto.setContact(contact);

            long nbOffres = offerRepository.countByCreatorId(acc.getId_acc());
            dto.setNombreOffres((int) nbOffres);

            dto.setNombreStagesActifs(0);
            dto.setDateInscription("");

            return dto;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(dtos);
    }

    @DeleteMapping("/entreprises/{id}")
    public ResponseEntity<Void> deleteEnterprise(@PathVariable Long id) {
        adminService.deleteAccount(id);
        return ResponseEntity.noContent().build();
    }
}
