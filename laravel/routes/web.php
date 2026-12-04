<?php

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

// JSON check that the app reaches its Postgres database
Route::get('/info', function () {
    return [
        'message' => 'Hello from Laravel on Rebasable',
        'laravel' => app()->version(),
        'database' => DB::connection()->getDriverName(),
        'migrations' => DB::table('migrations')->count(),
    ];
});
