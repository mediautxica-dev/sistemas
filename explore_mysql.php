<?php
try {
    $pdo = new \PDO("mysql:host=localhost;charset=utf8", "root", "");
    echo "ROOT_CONEXAO_OK\n";
    
    $stmt = $pdo->query("SHOW DATABASES");
    $dbs = $stmt->fetchAll(PDO::FETCH_COLUMN);
    echo "DATABASES_LOCAL: " . implode(", ", $dbs) . "\n";
} catch (\Exception $e) {
    echo "ROOT_CONEXAO_FALHOU: " . $e->getMessage() . "\n";
}
