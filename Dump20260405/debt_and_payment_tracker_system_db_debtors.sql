-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: debt_and_payment_tracker_system_db
-- ------------------------------------------------------
-- Server version	8.0.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Dumping data for table `debtors`
--

LOCK TABLES `debtors` WRITE;
/*!40000 ALTER TABLE `debtors` DISABLE KEYS */;
INSERT INTO `debtors` VALUES (1,1,'Juan B. Dela Cruz','0917 123 4567','Quezon City','2026-04-05 01:26:07'),(2,1,'Maria Clara Santos','0918 987 6543','Manila','2026-04-05 01:26:07'),(3,1,'Ricardo \"Ricky\" Reyes','0922 555 0101','Cebu City','2026-04-05 01:26:07'),(4,1,'Elena S. Dimagiba','0906 444 3322','Baguio City','2026-04-05 01:26:07'),(5,1,'Antonio Luna IV','0915 222 8899','Makati City','2026-04-05 01:26:07'),(6,1,'Josephine Bracken-Go','0927 333 7766','Davao City','2026-04-05 01:26:07'),(7,1,'Manuel P. Quezon','0919 111 0000','San Juan, Metro Manila','2026-04-05 01:26:07'),(8,1,'Corazon Cojuangco','0908 666 5544','Tarlac City','2026-04-05 01:26:07'),(9,1,'Ferdinand M. Edralin','0917 777 1234','Batac, Ilocos Norte','2026-04-05 01:26:07'),(10,1,'Miriam Defensor-Santiago','0920 888 9900','Quezon City','2026-04-05 01:26:07'),(11,1,'Andres B. Bonifacio','0905 555 4433','Manila','2026-04-05 01:26:07'),(12,1,'Gabriela Silang-Velez','0916 222 1111','Ilocos Sur','2026-04-05 01:26:07'),(13,1,'Emilio F. Aguinaldo','0921 333 2222','Cavite','2026-04-05 01:26:07'),(14,1,'Melchora \"Tandang Sora\" Aquino','0932 444 5555','QC','2026-04-05 01:26:07'),(15,1,'Lapu-Lapu D. Mactan','0915 999 8888','Lapu-Lapu City','2026-04-05 01:26:07'),(16,1,'Apolinario M. Mabini','0906 777 6666','Tanauan, Batangas','2026-04-05 01:26:07'),(17,1,'Jose P. Laurel','0918 111 2222','Manila','2026-04-05 01:26:07'),(18,1,'Sergio S. Osmeña','0927 555 6666','Cebu City','2026-04-05 01:26:07'),(19,1,'Ramon F. Magsaysay','0905 444 7777','Iba, Zambales','2026-04-05 01:26:07'),(20,1,'Diosdado P. Macapagal','0919 222 3333','Pampanga','2026-04-05 01:26:07'),(21,1,'Benigno S. Aquino Jr.','0917 888 7766','Quezon City','2026-04-05 01:26:07'),(22,1,'Gloria M. Arroyo','0922 111 4444','Guagua, Pampanga','2026-04-05 01:26:07'),(23,1,'Joseph E. Estrada','0908 555 9999','San Juan, Metro Manila','2026-04-05 01:26:07'),(24,1,'Fidel V. Ramos','0915 444 1111','Pangasinan','2026-04-05 01:26:07'),(25,1,'Rodrigo R. Duterte','0920 777 8888','Davao City','2026-04-05 01:26:07'),(26,1,'Bongbong R. Marcos','0916 333 4444','Ilocos Norte','2026-04-05 01:26:07'),(27,1,'Leni G. Robredo','0932 222 1111','Camarines Sur','2026-04-05 01:26:07'),(28,1,'Isko Moreno Domagoso','0917 444 5555','Manila','2026-04-05 01:26:07'),(29,1,'Manny \"Pacman\" Pacquiao','0918 666 7777','GenSan','2026-04-05 01:26:07'),(30,1,'Vilma Santos-Recto','0921 555 4444','Batangas','2026-04-05 01:26:07'),(31,1,'Sharon G. Cuneta','0906 999 0000','Pasay City','2026-04-05 01:26:07'),(32,1,'Nora C. Aunor','0915 111 0000','Iriga City','2026-04-05 01:26:07'),(33,1,'Lea M. Salonga','0927 222 3333','Muntinlupa','2026-04-05 01:26:07'),(34,1,'Catriona E. Gray','0919 444 5555','Albay','2026-04-05 01:26:07'),(35,1,'Pia A. Wurtzbach','0908 666 1111','Cagayan de Oro','2026-04-05 01:26:07'),(36,1,'Francis M. Magalona','0917 333 2222','Antipolo','2026-04-05 01:26:07'),(37,1,'Eraserheads O. Ely','0922 444 8888','Quezon City','2026-04-05 01:26:07'),(38,1,'Jose Marie Chan','0905 111 9999','Iloilo City','2026-04-05 01:26:07'),(39,1,'Dolphy \"Quizon\" Rodolfo','0916 777 5555','Manila','2026-04-05 01:26:07'),(40,1,'Kathryn B. Bernardo','0920 444 3333','Cabanatuan','2026-04-05 01:26:07'),(41,1,'Daniel P. Padilla','0932 555 6666','Tacloban City','2026-04-05 01:26:07'),(42,1,'Anne C. Curtis','0915 222 4444','Taguig','2026-04-05 01:26:07'),(43,1,'Vice Ganda','0906 111 8888','Quezon City','2026-04-05 01:26:07'),(44,1,'Coco B. Martin','0918 999 8888','Bulacan','2026-04-05 01:26:07'),(45,1,'Angel L. Locsin','0927 333 4444','Pasig City','2026-04-05 01:26:07'),(46,1,'Piolo J. Pascual','0919 555 1111','Batangas City','2026-04-05 01:26:07'),(47,1,'Judy Ann S. Santos','0908 444 2222','Manila','2026-04-05 01:26:07'),(48,1,'Dingdong F. Dantes','0917 222 9999','Quezon City','2026-04-05 01:26:07'),(49,1,'Marian R. Dantes','0922 777 5555','Cavite City','2026-04-05 01:26:07'),(50,1,'Jericho R. Rosales','0905 333 2222','Marikina City','2026-04-05 01:26:07'),(51,1,'namoco','093798628946893','montag','2026-04-05 03:59:19');
/*!40000 ALTER TABLE `debtors` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-05 16:12:47
