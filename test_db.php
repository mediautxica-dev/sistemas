<?php
require_once __DIR__ . '/vendor/autoload.php';
use App\classes\Conexao;

$conexao = new Conexao();
$pdo = $conexao->conectar();

if ($pdo instanceof \PDO) {
    echo "CONEXAO_OK\n";
    try {
        $stmt = $pdo->query("SHOW TABLES");
        $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
        echo "TABELAS_ENCONTRADAS: " . implode(", ", $tables) . "\n";
        
        if (in_array('usuarios', $tables)) {
            $stmt = $pdo->query("SELECT COUNT(*) FROM usuarios");
            $count = $stmt->fetchColumn();
            echo "TOTAL_USUARIOS: " . $count . "\n";
        } else {
            echo "TABELA 'usuarios' NAO ENCONTRADA\n";
        }
    } catch (\Exception $e) {
        echo "ERRO_CONSULTA: " . $e->getMessage() . "\n";
    }
} else {
    echo "CONEXAO_FALHOU\n";
}
