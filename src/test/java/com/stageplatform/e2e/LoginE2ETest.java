package com.stageplatform.e2e;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.junit.jupiter.api.*;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

import java.time.Duration;

import static org.junit.jupiter.api.Assertions.*;

@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
public class LoginE2ETest {

    private static WebDriver driver;

    @BeforeAll
    static void setupClass() {
        WebDriverManager.chromedriver().setup();
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless"); // Mode sans interface (optionnel)
        options.addArguments("--no-sandbox");
        options.addArguments("--disable-dev-shm-usage");
        driver = new ChromeDriver(options);
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
    }

    @Test
    @Order(1)
    @DisplayName("E2E - Accès à la page de connexion")
    void testAccessLoginPage() {
        driver.get("http://localhost:3000/login");
        
        String title = driver.getTitle();
        assertTrue(title.contains("Login") || title.contains("Connexion"));
        
        System.out.println("✅ Page de connexion accessible");
    }

    @Test
    @Order(2)
    @DisplayName("E2E - Connexion utilisateur")
    void testUserLogin() {
        driver.get("http://localhost:3000/login");
        
        // Remplir le formulaire
        WebElement emailInput = driver.findElement(By.name("email"));
        WebElement passwordInput = driver.findElement(By.name("password"));
        WebElement loginButton = driver.findElement(By.xpath("//button[@type='submit']"));
        
        emailInput.sendKeys("test@example.com");
        passwordInput.sendKeys("password123");
        loginButton.click();
        
        // Vérifier la redirection
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(5));
        String currentUrl = driver.getCurrentUrl();
        
        assertFalse(currentUrl.contains("/login"));
        System.out.println("✅ Connexion réussie - URL: " + currentUrl);
    }

    @Test
    @Order(3)
    @DisplayName("E2E - Liste des offres")
    void testOffersPage() {
        driver.get("http://localhost:3000/offers");
        
        // Vérifier la présence d'éléments
        WebElement offersContainer = driver.findElement(By.className("offers-container"));
        assertNotNull(offersContainer);
        
        System.out.println("✅ Page des offres affichée");
    }

    @AfterAll
    static void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}