<?php
// Controlador para el recurso 'miembros'
// Maneja las peticiones HTTP y devuelve respuestas JSON
class MiembroController {
    private $miembro;

    // Constructor: recibe la instancia del modelo Miembro
    public function __construct($miembro) {
        $this->miembro = $miembro;
    }

    // Procesar la petición según el método HTTP
    public function procesarPeticion($metodo, $id) {
        switch ($metodo) {
            case 'GET':
                if ($id) {
                    $this->obtenerUno($id);
                } else {
                    $this->obtenerTodos();
                }
                break;

            case 'POST':
                $this->crear();
                break;

            case 'PUT':
                if ($id) {
                    $this->actualizar($id);
                } else {
                    http_response_code(400);
                    echo json_encode(["mensaje" => "Se requiere un ID para actualizar"]);
                }
                break;

            case 'DELETE':
                if ($id) {
                    $this->eliminar($id);
                } else {
                    http_response_code(400);
                    echo json_encode(["mensaje" => "Se requiere un ID para eliminar"]);
                }
                break;

            default:
                // Método HTTP no soportado
                http_response_code(405);
                echo json_encode(["mensaje" => "Método no permitido"]);
                break;
        }
    }

    // Obtener todos los miembros
    private function obtenerTodos() {
        $resultado = $this->miembro->getAll();

        http_response_code(200);
        echo json_encode($resultado);
    }

    // Obtener un miembro por su ID
    private function obtenerUno($id) {
        $resultado = $this->miembro->getById($id);

        if ($resultado) {
            http_response_code(200);
            echo json_encode($resultado);
        } else {
            // Miembro no encontrado
            http_response_code(404);
            echo json_encode(["mensaje" => "Miembro no encontrado"]);
        }
    }

    // Crear un nuevo miembro
    private function crear() {
        // Leer los datos enviados en el cuerpo de la petición
        $data = json_decode(file_get_contents("php://input"), true);

        // Validar que los campos requeridos estén presentes
        if (
            empty($data['nombre']) ||
            empty($data['apellido']) ||
            empty($data['email']) ||
            empty($data['telefono']) ||
            empty($data['club_id'])
        ) {
            http_response_code(400);
            echo json_encode(["mensaje" => "Faltan campos requeridos (nombre, apellido, email, telefono, club_id)"]);
            return;
        }

        $nuevoId = $this->miembro->create($data);

        if ($nuevoId) {
            http_response_code(201);
            echo json_encode([
                "mensaje" => "Miembro creado exitosamente",
                "miembro_id" => $nuevoId
            ]);
        } else {
            http_response_code(500);
            echo json_encode(["mensaje" => "Error al crear el miembro"]);
        }
    }

    // Actualizar un miembro existente
    private function actualizar($id) {
        // Verificar que el miembro existe antes de actualizar
        $miembroExistente = $this->miembro->getById($id);

        if (!$miembroExistente) {
            http_response_code(404);
            echo json_encode(["mensaje" => "Miembro no encontrado"]);
            return;
        }

        // Leer los datos del cuerpo de la petición
        $data = json_decode(file_get_contents("php://input"), true);

        // Validar campos requeridos
        if (
            empty($data['nombre']) ||
            empty($data['apellido']) ||
            empty($data['email']) ||
            empty($data['telefono']) ||
            empty($data['club_id'])
        ) {
            http_response_code(400);
            echo json_encode(["mensaje" => "Faltan campos requeridos (nombre, apellido, email, telefono, club_id)"]);
            return;
        }

        if ($this->miembro->update($id, $data)) {
            http_response_code(200);
            echo json_encode(["mensaje" => "Miembro actualizado exitosamente"]);
        } else {
            http_response_code(500);
            echo json_encode(["mensaje" => "Error al actualizar el miembro"]);
        }
    }

    // Eliminar un miembro
    private function eliminar($id) {
        // Verificar que el miembro existe antes de eliminar
        $miembroExistente = $this->miembro->getById($id);

        if (!$miembroExistente) {
            http_response_code(404);
            echo json_encode(["mensaje" => "Miembro no encontrado"]);
            return;
        }

        if ($this->miembro->delete($id)) {
            http_response_code(200);
            echo json_encode(["mensaje" => "Miembro eliminado exitosamente"]);
        } else {
            http_response_code(500);
            echo json_encode(["mensaje" => "Error al eliminar el miembro"]);
        }
    }
}
