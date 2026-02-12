-- ============================================
-- MEDIS DATABASE SCHEMA
-- ============================================

-- Use the database
USE company_db;

-- ============================================
-- USER TABLE
-- ============================================
-- Check if user table exists and modify if needed
CREATE TABLE IF NOT EXISTS `user` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `username` VARCHAR(100) NOT NULL,
    `last_name` VARCHAR(100) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY `unique_user` (`username`, `last_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add password column if it doesn't exist (for existing tables)
-- ALTER TABLE `user` ADD COLUMN IF NOT EXISTS `password` VARCHAR(255) NOT NULL AFTER `last_name`;

-- ============================================
-- PROSPECT TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS `prospect` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `nom` VARCHAR(255) NOT NULL,
    `prenom` VARCHAR(255) NULL,
    `entreprise` VARCHAR(255) NULL,
    `telephone` VARCHAR(50) NULL,
    `email` VARCHAR(255) NULL,
    `adresse` TEXT NULL,
    `ville` VARCHAR(100) NULL,
    `code_postal` VARCHAR(20) NULL,
    `statut` ENUM('nouveau', 'contacte', 'interesse', 'client', 'perdu') DEFAULT 'nouveau',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- PRODUIT TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS `produit` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `nom` VARCHAR(255) NOT NULL,
    `description` TEXT NULL,
    `reference` VARCHAR(100) NULL,
    `categorie` VARCHAR(100) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- VISITE TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS `visite` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `prospect_id` INT NOT NULL,
    `user_id` INT NOT NULL,
    `date_visite` DATETIME NOT NULL,
    `notes` TEXT NULL,
    `statut` ENUM('planifiee', 'effectuee', 'annulee') DEFAULT 'planifiee',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`prospect_id`) REFERENCES `prospect`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- VISITE_PRODUIT TABLE (Junction Table)
-- ============================================
CREATE TABLE IF NOT EXISTS `visite_produit` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `visite_id` INT NOT NULL,
    `produit_id` INT NOT NULL,
    `quantite` INT DEFAULT 1,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`visite_id`) REFERENCES `visite`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`produit_id`) REFERENCES `produit`(`id`) ON DELETE CASCADE,
    UNIQUE KEY `unique_visite_produit` (`visite_id`, `produit_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX IF NOT EXISTS `idx_prospect_nom` ON `prospect`(`nom`);
CREATE INDEX IF NOT EXISTS `idx_prospect_statut` ON `prospect`(`statut`);
CREATE INDEX IF NOT EXISTS `idx_visite_date` ON `visite`(`date_visite`);
CREATE INDEX IF NOT EXISTS `idx_visite_prospect` ON `visite`(`prospect_id`);
CREATE INDEX IF NOT EXISTS `idx_visite_user` ON `visite`(`user_id`);
CREATE INDEX IF NOT EXISTS `idx_produit_nom` ON `produit`(`nom`);

SELECT '✅ Database schema created/updated successfully!' as Status;
