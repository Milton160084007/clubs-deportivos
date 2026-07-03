<?php
// Modelo para la tabla 'clubes'
// Maneja todas las operaciones CRUD sobre los clubes deportivos
class Club {
    private $conn;
    private $tabla = "clubes";

    // Constructor: recibe la conexión PDO
    public function __construct($db) {
        $this->conn = $db;
    }

    // Obtener todos los clubes
    public function getAll() {
        $query = "SELECT club_id, nombre, deporte, ubicacion, fecha_fundacion, created_at 
                  FROM " . $this->tabla . " 
                  ORDER BY created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt->fetchAll();
    }

    // Obtener un club por su ID
    public function getById($id) {
        $query = "SELECT club_id, nombre, deporte, ubicacion, fecha_fundacion, created_at 
                  FROM " . $this->tabla . " 
                  WHERE club_id = :id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id, PDO::PARAM_INT);
        $stmt->execute();

        return $stmt->fetch();
    }

    // Crear un nuevo club
    public function create($data) {
        $query = "INSERT INTO " . $this->tabla . " 
                  (nombre, deporte, ubicacion, fecha_fundacion) 
                  VALUES (:nombre, :deporte, :ubicacion, :fecha_fundacion)";

        $stmt = $this->conn->prepare($query);

        // Vincular parámetros de forma segura
        $stmt->bindParam(":nombre", $data['nombre']);
        $stmt->bindParam(":deporte", $data['deporte']);
        $stmt->bindParam(":ubicacion", $data['ubicacion']);
        $stmt->bindParam(":fecha_fundacion", $data['fecha_fundacion']);

        if ($stmt->execute()) {
            return $this->conn->lastInsertId();
        }

        return false;
    }

    // Actualizar un club existente
    public function update($id, $data) {
        $query = "UPDATE " . $this->tabla . " 
                  SET nombre = :nombre, 
                      deporte = :deporte, 
                      ubicacion = :ubicacion, 
                      fecha_fundacion = :fecha_fundacion 
                  WHERE club_id = :id";

        $stmt = $this->conn->prepare($query);

        // Vincular parámetros
        $stmt->bindParam(":nombre", $data['nombre']);
        $stmt->bindParam(":deporte", $data['deporte']);
        $stmt->bindParam(":ubicacion", $data['ubicacion']);
        $stmt->bindParam(":fecha_fundacion", $data['fecha_fundacion']);
        $stmt->bindParam(":id", $id, PDO::PARAM_INT);

        return $stmt->execute();
    }

    // Eliminar un club por su ID
    public function delete($id) {
        $query = "DELETE FROM " . $this->tabla . " WHERE club_id = :id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id, PDO::PARAM_INT);

        return $stmt->execute();
    }

    // Contar el total de clubes registrados
    public function count() {
        $query = "SELECT COUNT(*) as total FROM " . $this->tabla;

        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        $resultado = $stmt->fetch();
        return $resultado['total'];
    }
}
