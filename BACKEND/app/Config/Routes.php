<?php

use CodeIgniter\Router\RouteCollection;

/** @var RouteCollection $routes */
$routes->get('/', 'Home::index');

// API Group for Frontend Integration
$routes->group('api', static function ($routes) {
    $routes->options('(:any)', static function () {
        return response()->setStatusCode(200);
    });
    $routes->get('health', 'Api\ApiController::health');
    $routes->get('stats', 'Api\ApiController::stats');
    $routes->get('services', 'Api\ApiController::services');
    $routes->get('portfolio', 'Api\ApiController::portfolio');
    $routes->post('leads', 'Api\ApiController::createLead');
    $routes->get('leads', 'Api\ApiController::getLeads');
});
