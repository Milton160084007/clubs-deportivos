<?php
// Modelo para la tabla 'miembros'
// Maneja todas las operaciones CRUD sobre los miembros de clubes
class Miembro {
    private $conn;
    private $tabla = "miembros";

    // Constructor: recibe la conexión PDO
    public function __construct($db) {
        $this->conn = $db;
    }

    // Obtener todos los miembros con el nombre del club al que pertenecen
    public function getAll() {
        $query = "SELECT m.miembro_id, m.nombre, m.apellido, m.email, m.telefono, 
                         m.club_id, c.nombre AS club_nombre, m.created_at 
                  FROM " . $this->tabla . " m 
                  INNER JOIN clubes c ON m.club_id = c.club_id 
                  ORDER BY m.created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt->fetchAll();
    }

    // Obtener un miembro por su ID, incluyendo el nombre del club
    public function getById($id) {
        $query = "SELECT m.miembro_id, m.nombre, m.apellido, m.email, m.telefono, 
                         m.club_id, c.nombre AS club_nombre, m.created_at 
                  FROM " . $this->tabla . " m 
                  INNER JOIN clubes c ON m.club_id = c.club_id 
                  WHERE m.miembro_id = :id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id, PDO::PARAM_INT);
        $stmt->execute();

        return $stmt->fetch();
    }

    // Crear un nuevo miembro
    public function create($data) {
        $query = "INSERT INTO " . $this->tabla . " 
                  (nombre, apellido, email, telefono, club_id) 
                  VALUES (:nombre, :apellido, :email, :telefono, :club_id)";

        $stmt = $this->conn->prepare($query);

        // Vincular parámetros de forma segura
        $stmt->bindParam(":nombre", $data['nombre']);
        $stmt->bindParam(":apellido", $data['apellido']);
        $stmt->bindParam(":email", $data['email']);
        $stmt->bindParam(":telefono", $data['telefono']);
        $stmt->bindParam(":club_id", $data['club_id'], PDO::PARAM_INT);

        if ($stmt->execute()) {
            return $this->conn->lastInsertId();
        }

        return false;
    }

    // Actualizar un miembro existente
    public function update($id, $data) {
        $query = "UPDATE " . $this->tabla . " 
                  SET nombre = :nombre, 
                      apellido = :apellido, 
                      email = :email, 
                      telefono = :telefono, 
                      club_id = :club_id 
                  WHERE miembro_id = :id";

        $stmt = $this->conn->prepare($query);

        // Vincular parámetros
        $stmt->bindParam(":nombre", $data['nombre']);
        $stmt->bindParam(":apellido", $data['apellido']);
        $stmt->bindParam(":email", $data['email']);
        $stmt->bindParam(":telefono", $data['telefono']);
        $stmt->bindParam(":club_id", $data['club_id'], PDO::PARAM_INT);
        $stmt->bindParam(":id", $id, PDO::PARAM_INT);

        return $stmt->execute();
    }

    // Eliminar un miembro por su ID
    public function delete($id) {
        $query = "DELETE FROM " . $this->tabla . " WHERE miembro_id = :id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id, PDO::PARAM_INT);

        return $stmt->execute();
    }

    // Contar el total de miembros registrados
    public function count() {
        $query = "SELECT COUNT(*) as total FROM " . $this->tabla;

        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        $resultado = $stmt->fetch();
        return $resultado['total'];
    }
}
