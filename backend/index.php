<?php
// ============================================
// Punto de entrada principal de la API REST
// Enrutador que dirige las peticiones al controlador correspondiente
// ============================================

// Establecer cabeceras CORS para permitir peticiones desde Angular (localhost:4200)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

// Manejar peticiones preflight (OPTIONS) de CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Incluir archivos de configuración, modelos y controladores
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/models/Club.php';
require_once __DIR__ . '/models/Miembro.php';
require_once __DIR__ . '/controllers/ClubController.php';
require_once __DIR__ . '/controllers/MiembroController.php';

// Obtener la URI de la petición y limpiarla
$requestUri = $_SERVER['REQUEST_URI'];

// Eliminar la ruta base del proyecto de la URI
$basePath = '/clubs-deportivos-api';
$uri = str_replace($basePath, '', parse_url($requestUri, PHP_URL_PATH));

// Dividir la URI en segmentos (ej: /clubes/5 -> ['clubes', '5'])
$segments = explode('/', trim($uri, '/'));

// Determinar el recurso solicitado y el ID (si existe)
$recurso = $segments[0] ?? '';
$id = $segments[1] ?? null;

// Obtener el método HTTP de la petición
$metodo = $_SERVER['REQUEST_METHOD'];

// Crear la conexión a la base de datos
$database = new Database();
$db = $database->getConnection();

// Enrutar la petición al controlador correspondiente
switch ($recurso) {
    case 'clubes':
        // Crear instancia del modelo y controlador de clubes
        $club = new Club($db);
        $controller = new ClubController($club);
        $controller->procesarPeticion($metodo, $id);
        break;

    case 'miembros':
        // Crear instancia del modelo y controlador de miembros
        $miembro = new Miembro($db);
        $controller = new MiembroController($miembro);
        $controller->procesarPeticion($metodo, $id);
        break;

    default:
        // Ruta no encontrada - devolver error 404
        http_response_code(404);
        echo json_encode([
            "mensaje" => "Recurso no encontrado",
            "rutas_disponibles" => [
                "GET /clubes" => "Listar todos los clubes",
                "GET /clubes/{id}" => "Obtener un club por ID",
                "POST /clubes" => "Crear un nuevo club",
                "PUT /clubes/{id}" => "Actualizar un club",
                "DELETE /clubes/{id}" => "Eliminar un club",
                "GET /miembros" => "Listar todos los miembros",
                "GET /miembros/{id}" => "Obtener un miembro por ID",
                "POST /miembros" => "Crear un nuevo miembro",
                "PUT /miembros/{id}" => "Actualizar un miembro",
                "DELETE /miembros/{id}" => "Eliminar un miembro"
            ]
        ]);
        break;
}
