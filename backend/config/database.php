<?php
// Clase para manejar la conexión a la base de datos
class Database {
    // Datos de conexión al servidor MySQL
    private $host = "localhost";
    private $db_name = "clubs_deportivos";
    private $username = "root";
    private $password = "";
    private $conn;

    // Método para obtener la conexión PDO
    public function getConnection() {
        $this->conn = null;

        try {
            // Crear conexión PDO con charset utf8mb4
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name . ";charset=utf8mb4",
                $this->username,
                $this->password
            );

            // Configurar PDO para que lance excepciones en caso de error
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

            // Usar nombres de columnas como claves en los resultados
            $this->conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

        } catch (PDOException $e) {
            // Mostrar mensaje de error si la conexión falla
            echo json_encode(["mensaje" => "Error de conexión: " . $e->getMessage()]);
            exit;
        }

        return $this->conn;
    }
}
