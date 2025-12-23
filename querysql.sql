-- Active: 1766446172455@@127.0.0.1@3306@bdl_medical_appointment
SHOW ENGINES;

CREATE TABLE IF NOT EXISTS appointments (
    patientid BIGINT,
    appointmentid BIGINT PRIMARY KEY,
    gender CHAR(1),
    scheduledday DATETIME,
    appointmentday DATETIME,
    age INT,
    neighbourhood VARCHAR(100),
    scholarship TINYINT,
    hipertension TINYINT,
    diabetes TINYINT,
    alcoholism TINYINT,
    handcap TINYINT,
    sms_received TINYINT,
    no_show BOOLEAN
) ENGINE=InnoDB;

SELECT * FROM appointments;
SELECT * FROM appointments WHERE appointmentid = '5139834';

INSERT INTO appointments VALUES (101020, 21210, 'M', NOW(), NOW(), 20, 'WILL OF DAN', 1, 1,1,0,1,0,1);