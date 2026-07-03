<?php
// Controlador para el recurso 'clubes'
// Maneja las peticiones HTTP y devuelve respuestas JSON
class ClubController {
    private $club;

    // Constructor: recibe la instancia del modelo Club
    public function __construct($club) {
        $this->club = $club;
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

    // Obtener todos los clubes
    private function obtenerTodos() {
        $resultado = $this->club->getAll();

        http_response_code(200);
        echo json_encode($resultado);
    }

    // Obtener un club por su ID
    private function obtenerUno($id) {
        $resultado = $this->club->getById($id);

        if ($resultado) {
            http_response_code(200);
            echo json_encode($resultado);
        } else {
            // Club no encontrado
            http_response_code(404);
            echo json_encode(["mensaje" => "Club no encontrado"]);
        }
    }

    // Crear un nuevo club
    private function crear() {
        // Leer los datos enviados en el cuerpo de la petición
        $data = json_decode(file_get_contents("php://input"), true);

        // Validar que los campos requeridos estén presentes
        if (
            empty($data['nombre']) ||
            empty($data['deporte']) ||
            empty($data['ubicacion']) ||
            empty($data['fecha_fundacion'])
        ) {
            http_response_code(400);
            echo json_encode(["mensaje" => "Faltan campos requeridos (nombre, deporte, ubicacion, fecha_fundacion)"]);
            return;
        }

        $nuevoId = $this->club->create($data);

        if ($nuevoId) {
            http_response_code(201);
            echo json_encode([
                "mensaje" => "Club creado exitosamente",
                "club_id" => $nuevoId
            ]);
        } else {
            http_response_code(500);
            echo json_encode(["mensaje" => "Error al crear el club"]);
        }
    }

    // Actualizar un club existente
    private function actualizar($id) {
        // Verificar que el club existe antes de actualizar
        $clubExistente = $this->club->getById($id);

        if (!$clubExistente) {
            http_response_code(404);
            echo json_encode(["mensaje" => "Club no encontrado"]);
            return;
        }

        // Leer los datos del cuerpo de la petición
        $data = json_decode(file_get_contents("php://input"), true);

        // Validar campos requeridos
        if (
            empty($data['nombre']) ||
            empty($data['deporte']) ||
            empty($data['ubicacion']) ||
            empty($data['fecha_fundacion'])
        ) {
            http_response_code(400);
            echo json_encode(["mensaje" => "Faltan campos requeridos (nombre, deporte, ubicacion, fecha_fundacion)"]);
            return;
        }

        if ($this->club->update($id, $data)) {
            http_response_code(200);
            echo json_encode(["mensaje" => "Club actualizado exitosamente"]);
        } else {
            http_response_code(500);
            echo json_encode(["mensaje" => "Error al actualizar el club"]);
        }
    }

    // Eliminar un club
    private function eliminar($id) {
        // Verificar que el club existe antes de eliminar
        $clubExistente = $this->club->getById($id);

        if (!$clubExistente) {
            http_response_code(404);
            echo json_encode(["mensaje" => "Club no encontrado"]);
            return;
        }

        if ($this->club->delete($id)) {
            http_response_code(200);
            echo json_encode(["mensaje" => "Club eliminado exitosamente"]);
        } else {
            http_response_code(500);
            echo json_encode(["mensaje" => "Error al eliminar el club"]);
        }
    }
}
