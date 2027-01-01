<?php

declare(strict_types=1);

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Slim\Factory\AppFactory;

require __DIR__ . '/../vendor/autoload.php';

$app = AppFactory::create();

$app->addBodyParsingMiddleware();
$app->addRoutingMiddleware();
$app->addErrorMiddleware(false, true, true);

$app->get('/health', function (
  ServerRequestInterface $request,
  ResponseInterface $response
): ResponseInterface {
  $response->getBody()->write(json_encode([
    'status' => 'ok'
  ]));

  return $response
    ->withHeader('Content-Type', 'application/json');
});

$app->run();