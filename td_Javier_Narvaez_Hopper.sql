// Here we are going to create de DB for ExpertSoft company
CREATE DATABASE td_Javier_Narvaez_Hopper;
USE td_Javier_Narvaez_Hopper;

CREATE TABLE fintechs (
    id_fintech_platform INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL
);

CREATE TABLE transaction_type (
    id_transaction_type INT PRIMARY KEY AUTO_INCREMENT,
    type VARCHAR(50) NOT NULL
);

CREATE TABLE addresses (
    id_address INT PRIMARY KEY AUTO_INCREMENT,
    street VARCHAR(50),
    postal_code INT,
    avenue INT,
    apartment_or_number varchar(60)
);

CREATE TABLE clients (
    id_client INT PRIMARY KEY AUTO_INCREMENT,
    fullname VARCHAR(50) NOT NULL,
    PIN INT,
    telephone_number varchar(50),
    id_address INT NOT NULL,
    FOREIGN KEY (id_address) REFERENCES addresses(id_address)
);

CREATE TABLE checks(
    id_check INT PRIMARY KEY AUTO_INCREMENT,
    check_number VARCHAR(50) NOT NULL,
    checked_period VARCHAR(8),
    amount_checked INT,
    amount_paid INT
);

CREATE TABLE transactions(
    id_transaction INT PRIMARY KEY AUTO_INCREMENT,
    date_time DATETIME,
    amount INT,
    state VARCHAR(50),
    id_transaction_type INT,
    id_fintech_platform INT,
    id_client INT,
    id_check INT,
    FOREIGN KEY (id_transaction_type) REFERENCES transaction_type(id_transaction_type),
    FOREIGN KEY (id_fintech_platform) REFERENCES fintechs(id_fintech_platform),
    FOREIGN KEY (id_client) REFERENCES clients(id_client),
    FOREIGN KEY (id_check) REFERENCES checks(id_check)
);

// se adiciono la tabla addresses para lograr de manera mas sencilla la carga de datos desde el csv
ALTER TABLE addresses ADD COLUMN shortcut VARCHAR(60);
