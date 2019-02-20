<?php return array (
  'activitylog' => 
  array (
    'enabled' => true,
    'delete_records_older_than_days' => 365,
    'default_log_name' => 'administrator',
    'default_auth_driver' => NULL,
    'subject_returns_soft_deleted_models' => false,
    'activity_model' => 'App\\Models\\Bita\\LogActivity',
    'table_name' => 'bita.activity_log',
  ),
  'app' => 
  array (
    'name' => 'Administrator COPO',
    'env' => 'production',
    'debug' => false,
    'url' => 'http://localhost',
    'timezone' => 'America/Bogota',
    'locale' => 'es',
    'fallback_locale' => 'es',
    'key' => 'aggcKFkOxfv41eP1yIGaomBI96mxxIsj',
    'cipher' => 'AES-256-CBC',
    'log' => 'single',
    'log_level' => 'debug',
    'providers' => 
    array (
      0 => 'Illuminate\\Auth\\AuthServiceProvider',
      1 => 'Illuminate\\Broadcasting\\BroadcastServiceProvider',
      2 => 'Illuminate\\Bus\\BusServiceProvider',
      3 => 'Illuminate\\Cache\\CacheServiceProvider',
      4 => 'Illuminate\\Foundation\\Providers\\ConsoleSupportServiceProvider',
      5 => 'Illuminate\\Cookie\\CookieServiceProvider',
      6 => 'Illuminate\\Database\\DatabaseServiceProvider',
      7 => 'Illuminate\\Encryption\\EncryptionServiceProvider',
      8 => 'Illuminate\\Filesystem\\FilesystemServiceProvider',
      9 => 'Illuminate\\Foundation\\Providers\\FoundationServiceProvider',
      10 => 'Illuminate\\Hashing\\HashServiceProvider',
      11 => 'Illuminate\\Mail\\MailServiceProvider',
      12 => 'Illuminate\\Pagination\\PaginationServiceProvider',
      13 => 'Illuminate\\Pipeline\\PipelineServiceProvider',
      14 => 'Illuminate\\Queue\\QueueServiceProvider',
      15 => 'Illuminate\\Redis\\RedisServiceProvider',
      16 => 'Illuminate\\Auth\\Passwords\\PasswordResetServiceProvider',
      17 => 'Illuminate\\Session\\SessionServiceProvider',
      18 => 'Illuminate\\Translation\\TranslationServiceProvider',
      19 => 'Illuminate\\Validation\\ValidationServiceProvider',
      20 => 'Illuminate\\View\\ViewServiceProvider',
      21 => 'App\\Providers\\AppServiceProvider',
      22 => 'App\\Providers\\AuthServiceProvider',
      23 => 'App\\Providers\\EventServiceProvider',
      24 => 'App\\Providers\\RouteServiceProvider',
      25 => 'App\\Providers\\PdfServiceProvider',
      26 => 'Jenssegers\\Mongodb\\MongodbServiceProvider',
      27 => 'Collective\\Html\\HtmlServiceProvider',
      28 => 'Aws\\Laravel\\AwsServiceProvider',
      29 => 'Lord\\Laroute\\LarouteServiceProvider',
      30 => 'Maatwebsite\\Excel\\ExcelServiceProvider',
      31 => 'Zizaco\\Entrust\\EntrustServiceProvider',
      32 => 'Yajra\\Datatables\\DatatablesServiceProvider',
      33 => 'Intervention\\Image\\ImageServiceProvider',
    ),
    'aliases' => 
    array (
      'App' => 'Illuminate\\Support\\Facades\\App',
      'Artisan' => 'Illuminate\\Support\\Facades\\Artisan',
      'Auth' => 'Illuminate\\Support\\Facades\\Auth',
      'Blade' => 'Illuminate\\Support\\Facades\\Blade',
      'Bus' => 'Illuminate\\Support\\Facades\\Bus',
      'Cache' => 'Illuminate\\Support\\Facades\\Cache',
      'Config' => 'Illuminate\\Support\\Facades\\Config',
      'Cookie' => 'Illuminate\\Support\\Facades\\Cookie',
      'Crypt' => 'Illuminate\\Support\\Facades\\Crypt',
      'DB' => 'Illuminate\\Support\\Facades\\DB',
      'Eloquent' => 'Illuminate\\Database\\Eloquent\\Model',
      'Event' => 'Illuminate\\Support\\Facades\\Event',
      'File' => 'Illuminate\\Support\\Facades\\File',
      'Gate' => 'Illuminate\\Support\\Facades\\Gate',
      'Hash' => 'Illuminate\\Support\\Facades\\Hash',
      'Input' => 'Illuminate\\Support\\Facades\\Input',
      'Lang' => 'Illuminate\\Support\\Facades\\Lang',
      'Log' => 'Illuminate\\Support\\Facades\\Log',
      'Mail' => 'Illuminate\\Support\\Facades\\Mail',
      'Password' => 'Illuminate\\Support\\Facades\\Password',
      'Queue' => 'Illuminate\\Support\\Facades\\Queue',
      'Redirect' => 'Illuminate\\Support\\Facades\\Redirect',
      'Redis' => 'Illuminate\\Support\\Facades\\Redis',
      'Request' => 'Illuminate\\Support\\Facades\\Request',
      'Response' => 'Illuminate\\Support\\Facades\\Response',
      'Route' => 'Illuminate\\Support\\Facades\\Route',
      'Schema' => 'Illuminate\\Support\\Facades\\Schema',
      'Session' => 'Illuminate\\Support\\Facades\\Session',
      'Storage' => 'Illuminate\\Support\\Facades\\Storage',
      'URL' => 'Illuminate\\Support\\Facades\\URL',
      'Validator' => 'Illuminate\\Support\\Facades\\Validator',
      'View' => 'Illuminate\\Support\\Facades\\View',
      'PDF' => 'Barryvdh\\DomPDF\\Facade',
      'Excel' => 'Maatwebsite\\Excel\\Facades\\Excel',
      'Form' => 'Collective\\Html\\FormFacade',
      'HTML' => 'Collective\\Html\\HtmlFacade',
      'Entrust' => 'Zizaco\\Entrust\\EntrustFacade',
      'Datatables' => 'Yajra\\Datatables\\Datatables',
      'AWS' => 'Aws\\Laravel\\AwsFacade',
      'Image' => 'Intervention\\Image\\Facades\\Image',
    ),
  ),
  'auth' => 
  array (
    'defaults' => 
    array (
      'guard' => 'web',
      'passwords' => 'users',
    ),
    'guards' => 
    array (
      'web' => 
      array (
        'driver' => 'session',
        'provider' => 'users',
      ),
      'api' => 
      array (
        'driver' => 'token',
        'provider' => 'users',
      ),
    ),
    'providers' => 
    array (
      'users' => 
      array (
        'driver' => 'eloquent',
        'model' => 'App\\Models\\Seguridad\\Usuario',
      ),
    ),
    'passwords' => 
    array (
      'users' => 
      array (
        'provider' => 'users',
        'email' => 'auth.emails.password',
        'table' => 'password_resets',
        'expire' => 60,
      ),
    ),
  ),
  'aws' => 
  array (
    'region' => 'us-west-2',
    'version' => 'latest',
    'ua_append' => 
    array (
      0 => 'L5MOD/3.3.1',
    ),
    'credentials' => 
    array (
      'key' => 'AKIAIHA6MKLO5U7CECGA',
      'secret' => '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',
    ),
  ),
  'broadcasting' => 
  array (
    'default' => 'redis',
    'connections' => 
    array (
      'pusher' => 
      array (
        'driver' => 'pusher',
        'key' => NULL,
        'secret' => NULL,
        'app_id' => NULL,
        'options' => 
        array (
        ),
      ),
      'redis' => 
      array (
        'driver' => 'redis',
        'connection' => 'default',
      ),
      'log' => 
      array (
        'driver' => 'log',
      ),
    ),
  ),
  'cache' => 
  array (
    'default' => 'redis',
    'stores' => 
    array (
      'apc' => 
      array (
        'driver' => 'apc',
      ),
      'array' => 
      array (
        'driver' => 'array',
      ),
      'database' => 
      array (
        'driver' => 'database',
        'table' => 'cache',
        'connection' => NULL,
      ),
      'file' => 
      array (
        'driver' => 'file',
<<<<<<< HEAD
        'path' => '/opt/lampp/htdocs/administrator/storage/framework/cache',
=======
        'path' => '/usr/local/apache/htdocs/administrator/storage/framework/cache',
>>>>>>> bfa5bd807bb6d18630cf7eb93a38d706625cc53d
      ),
      'memcached' => 
      array (
        'driver' => 'memcached',
        'servers' => 
        array (
          0 => 
          array (
            'host' => '127.0.0.1',
            'port' => 11211,
            'weight' => 100,
          ),
        ),
      ),
      'redis' => 
      array (
        'driver' => 'redis',
        'connection' => 'default',
      ),
    ),
    'prefix' => 'cache_admin_tp',
  ),
  'compile' => 
  array (
    'files' => 
    array (
    ),
    'providers' => 
    array (
    ),
  ),
  'database' => 
  array (
    'fetch' => 8,
    'default' => 'pgsql',
    'connections' => 
    array (
      'sqlite' => 
      array (
        'driver' => 'sqlite',
<<<<<<< HEAD
        'database' => '/opt/lampp/htdocs/administrator/database/database.sqlite',
=======
        'database' => '/usr/local/apache/htdocs/administrator/database/database.sqlite',
>>>>>>> bfa5bd807bb6d18630cf7eb93a38d706625cc53d
        'prefix' => '',
      ),
      'mysql' => 
      array (
        'driver' => 'mysql',
        'host' => '172.31.44.90',
        'database' => 'tuproyecto',
        'username' => 'tuproyecto',
        'password' => 'postupTupr0y3ct0!.co13',
        'charset' => 'utf8',
        'collation' => 'utf8_unicode_ci',
        'prefix' => '',
        'strict' => false,
      ),
      'pgsql' => 
      array (
        'driver' => 'pgsql',
        'host' => '172.31.44.90',
        'database' => 'tuproyecto',
        'username' => 'tuproyecto',
        'password' => 'postupTupr0y3ct0!.co13',
        'charset' => 'utf8',
        'prefix' => '',
        'schema' => 'public',
      ),
      'sqlsrv' => 
      array (
        'driver' => 'sqlsrv',
        'host' => '172.31.44.90',
        'database' => 'tuproyecto',
        'username' => 'tuproyecto',
        'password' => 'postupTupr0y3ct0!.co13',
        'charset' => 'utf8',
        'prefix' => '',
      ),
      'mongodb' => 
      array (
        'driver' => 'mongodb',
<<<<<<< HEAD
        'host' => 'localhost',
        'port' => 27017,
        'database' => NULL,
        'username' => NULL,
        'password' => NULL,
=======
        'host' => '172.31.44.90',
        'port' => '27017',
        'database' => 'tuproyecto',
        'username' => 'tuproyecto',
        'password' => 'mongoTupr0y3ct0',
>>>>>>> bfa5bd807bb6d18630cf7eb93a38d706625cc53d
        'options' => 
        array (
          'database' => 'tuproyecto',
        ),
      ),
    ),
    'migrations' => 'migrations',
    'redis' => 
    array (
      'cluster' => false,
      'default' => 
      array (
        'host' => '172.31.44.90',
        'port' => 6379,
        'database' => 0,
      ),
    ),
  ),
  'datatables' => 
  array (
    'search' => 
    array (
      'smart' => true,
      'case_insensitive' => true,
      'use_wildcards' => false,
    ),
    'index_column' => 'DT_Row_Index',
    'engines' => 
    array (
      'eloquent' => 'Yajra\\DataTables\\EloquentDataTable',
      'query' => 'Yajra\\DataTables\\QueryDataTable',
      'collection' => 'Yajra\\DataTables\\CollectionDataTable',
      'resource' => 'Yajra\\DataTables\\ApiResourceDataTable',
    ),
    'builders' => 
    array (
    ),
    'nulls_last_sql' => '%s %s NULLS LAST',
    'error' => NULL,
    'columns' => 
    array (
      'excess' => 
      array (
        0 => 'rn',
        1 => 'row_num',
      ),
      'escape' => '*',
      'raw' => 
      array (
        0 => 'action',
      ),
      'blacklist' => 
      array (
        0 => 'password',
        1 => 'remember_token',
      ),
      'whitelist' => '*',
    ),
    'json' => 
    array (
      'header' => 
      array (
      ),
      'options' => 0,
    ),
    'fractal' => 
    array (
      'includes' => 'include',
      'serializer' => 'League\\Fractal\\Serializer\\DataArraySerializer',
    ),
    'script_template' => 'datatables::script',
    'namespace' => 
    array (
      'base' => 'DataTables',
      'model' => '',
    ),
    'pdf_generator' => 'excel',
    'snappy' => 
    array (
      'options' => 
      array (
        'no-outline' => true,
        'margin-left' => '0',
        'margin-right' => '0',
        'margin-top' => '10mm',
        'margin-bottom' => '10mm',
      ),
      'orientation' => 'landscape',
    ),
  ),
  'dompdf' => 
  array (
    'show_warnings' => false,
    'orientation' => 'portrait',
    'defines' => 
    array (
<<<<<<< HEAD
      'font_dir' => '/opt/lampp/htdocs/administrator/storage/fonts/',
      'font_cache' => '/opt/lampp/htdocs/administrator/storage/fonts/',
      'temp_dir' => '/opt/lampp/htdocs/administrator/storage/temp/',
      'chroot' => '/opt/lampp/htdocs/administrator',
=======
      'font_dir' => '/usr/local/apache/htdocs/administrator/storage/fonts/',
      'font_cache' => '/usr/local/apache/htdocs/administrator/storage/fonts/',
      'temp_dir' => '/usr/local/apache/htdocs/administrator/storage/temp/',
      'chroot' => '/usr/local/apache/htdocs/administrator',
>>>>>>> bfa5bd807bb6d18630cf7eb93a38d706625cc53d
      'enable_font_subsetting' => false,
      'pdf_backend' => 'CPDF',
      'default_media_type' => 'screen',
      'default_paper_size' => 'a4',
      'default_font' => 'serif',
      'dpi' => 96,
      'enable_php' => false,
      'enable_javascript' => true,
      'enable_remote' => true,
      'font_height_ratio' => 1.1,
      'enable_html5_parser' => true,
      'context' => 
      array (
        'ssl' => 
        array (
          'verify_peer' => false,
          'verify_peer_name' => false,
          'allow_self_signed' => true,
        ),
      ),
    ),
  ),
  'entrust' => 
  array (
    'role' => 'App\\Models\\Seguridad\\Rol',
    'roles_table' => 'seguridad.rol',
    'permission' => 'App\\Models\\Seguridad\\Permiso',
    'permissions_table' => 'seguridad.permiso',
    'permission_role_table' => 'seguridad.permiso_rol',
    'role_user_table' => 'seguridad.rol_usuario',
    'user_foreign_key' => 'user_id',
    'role_foreign_key' => 'role_id',
  ),
  'excel' => 
  array (
    'cache' => 
    array (
      'enable' => true,
      'driver' => 'memory',
      'settings' => 
      array (
        'memoryCacheSize' => '32MB',
        'cacheTime' => 600,
      ),
      'memcache' => 
      array (
        'host' => 'localhost',
        'port' => 11211,
      ),
<<<<<<< HEAD
      'dir' => '/opt/lampp/htdocs/administrator/storage/cache',
=======
      'dir' => '/usr/local/apache/htdocs/administrator/storage/cache',
>>>>>>> bfa5bd807bb6d18630cf7eb93a38d706625cc53d
    ),
    'properties' => 
    array (
      'creator' => 'Maatwebsite',
      'lastModifiedBy' => 'Maatwebsite',
      'title' => 'Spreadsheet',
      'description' => 'Default spreadsheet export',
      'subject' => 'Spreadsheet export',
      'keywords' => 'maatwebsite, excel, export',
      'category' => 'Excel',
      'manager' => 'Maatwebsite',
      'company' => 'Maatwebsite',
    ),
    'sheets' => 
    array (
      'pageSetup' => 
      array (
        'orientation' => 'portrait',
        'paperSize' => '9',
        'scale' => '100',
        'fitToPage' => false,
        'fitToHeight' => true,
        'fitToWidth' => true,
        'columnsToRepeatAtLeft' => 
        array (
          0 => '',
          1 => '',
        ),
        'rowsToRepeatAtTop' => 
        array (
          0 => 0,
          1 => 0,
        ),
        'horizontalCentered' => false,
        'verticalCentered' => false,
        'printArea' => NULL,
        'firstPageNumber' => NULL,
      ),
    ),
    'creator' => 'Maatwebsite',
    'csv' => 
    array (
      'delimiter' => ',',
      'enclosure' => '"',
      'line_ending' => '
',
      'use_bom' => false,
    ),
    'export' => 
    array (
      'autosize' => true,
      'autosize-method' => 'approx',
      'generate_heading_by_indices' => true,
      'merged_cell_alignment' => 'left',
      'calculate' => false,
      'includeCharts' => false,
      'sheets' => 
      array (
        'page_margin' => false,
        'nullValue' => NULL,
        'startCell' => 'A1',
        'strictNullComparison' => false,
      ),
      'store' => 
      array (
<<<<<<< HEAD
        'path' => '/opt/lampp/htdocs/administrator/storage/exports',
=======
        'path' => '/usr/local/apache/htdocs/administrator/storage/exports',
>>>>>>> bfa5bd807bb6d18630cf7eb93a38d706625cc53d
        'returnInfo' => false,
      ),
      'pdf' => 
      array (
        'driver' => 'DomPDF',
        'drivers' => 
        array (
          'DomPDF' => 
          array (
<<<<<<< HEAD
            'path' => '/opt/lampp/htdocs/administrator/vendor/dompdf/dompdf/',
          ),
          'tcPDF' => 
          array (
            'path' => '/opt/lampp/htdocs/administrator/vendor/tecnick.com/tcpdf/',
          ),
          'mPDF' => 
          array (
            'path' => '/opt/lampp/htdocs/administrator/vendor/mpdf/mpdf/',
=======
            'path' => '/usr/local/apache/htdocs/administrator/vendor/dompdf/dompdf/',
          ),
          'tcPDF' => 
          array (
            'path' => '/usr/local/apache/htdocs/administrator/vendor/tecnick.com/tcpdf/',
          ),
          'mPDF' => 
          array (
            'path' => '/usr/local/apache/htdocs/administrator/vendor/mpdf/mpdf/',
>>>>>>> bfa5bd807bb6d18630cf7eb93a38d706625cc53d
          ),
        ),
      ),
    ),
    'filters' => 
    array (
      'registered' => 
      array (
        'chunk' => 'Maatwebsite\\Excel\\Filters\\ChunkReadFilter',
      ),
      'enabled' => 
      array (
      ),
    ),
    'import' => 
    array (
      'heading' => 'slugged',
      'startRow' => 1,
      'separator' => '_',
      'includeCharts' => false,
      'to_ascii' => true,
      'encoding' => 
      array (
        'input' => 'UTF-8',
        'output' => 'UTF-8',
      ),
      'calculate' => true,
      'ignoreEmpty' => false,
      'force_sheets_collection' => false,
      'dates' => 
      array (
        'enabled' => true,
        'format' => false,
        'columns' => 
        array (
        ),
      ),
      'sheets' => 
      array (
        'test' => 
        array (
          'firstname' => 'A2',
        ),
      ),
    ),
    'views' => 
    array (
      'styles' => 
      array (
        'th' => 
        array (
          'font' => 
          array (
            'bold' => true,
            'size' => 12,
          ),
        ),
        'strong' => 
        array (
          'font' => 
          array (
            'bold' => true,
            'size' => 12,
          ),
        ),
        'b' => 
        array (
          'font' => 
          array (
            'bold' => true,
            'size' => 12,
          ),
        ),
        'i' => 
        array (
          'font' => 
          array (
            'italic' => true,
            'size' => 12,
          ),
        ),
        'h1' => 
        array (
          'font' => 
          array (
            'bold' => true,
            'size' => 24,
          ),
        ),
        'h2' => 
        array (
          'font' => 
          array (
            'bold' => true,
            'size' => 18,
          ),
        ),
        'h3' => 
        array (
          'font' => 
          array (
            'bold' => true,
            'size' => 13.5,
          ),
        ),
        'h4' => 
        array (
          'font' => 
          array (
            'bold' => true,
            'size' => 12,
          ),
        ),
        'h5' => 
        array (
          'font' => 
          array (
            'bold' => true,
            'size' => 10,
          ),
        ),
        'h6' => 
        array (
          'font' => 
          array (
            'bold' => true,
            'size' => 7.5,
          ),
        ),
        'a' => 
        array (
          'font' => 
          array (
            'underline' => true,
            'color' => 
            array (
              'argb' => 'FF0000FF',
            ),
          ),
        ),
        'hr' => 
        array (
          'borders' => 
          array (
            'bottom' => 
            array (
              'style' => 'thin',
              'color' => 
              array (
                0 => 'FF000000',
              ),
            ),
          ),
        ),
      ),
    ),
  ),
  'filesystems' => 
  array (
    'default' => 's3',
    'cloud' => 's3',
    'disks' => 
    array (
      'local' => 
      array (
        'driver' => 'local',
<<<<<<< HEAD
        'root' => '/opt/lampp/htdocs/administrator/storage/app',
=======
        'root' => '/usr/local/apache/htdocs/administrator/storage/app',
>>>>>>> bfa5bd807bb6d18630cf7eb93a38d706625cc53d
      ),
      'ftp' => 
      array (
        'driver' => 'ftp',
        'host' => 'ftp.example.com',
        'username' => 'your-username',
        'password' => 'your-password',
      ),
      's3' => 
      array (
        'driver' => 's3',
        'key' => 'AKIAIHA6MKLO5U7CECGA',
        'secret' => 'b1HmNkaxb+/nGZKC3vbRQvTzZV1WpQn6b4phTwUY',
        'region' => 'us-west-2',
        'bucket' => 'static.tuproyecto.com',
      ),
      'rackspace' => 
      array (
        'driver' => 'rackspace',
        'username' => 'your-username',
        'key' => 'your-key',
        'container' => 'your-container',
        'endpoint' => 'https://identity.api.rackspacecloud.com/v2.0/',
        'region' => 'IAD',
        'url_type' => 'publicURL',
      ),
    ),
  ),
  'laroute' => 
  array (
    'path' => 'resources/assets/js/helpers',
    'filename' => 'routes',
    'namespace' => 'Route',
    'absolute' => false,
    'filter' => 'all',
    'action_namespace' => '',
    'template' => 'vendor/lord/laroute/src/templates/laroute.js',
    'prefix' => '',
  ),
  'mail' => 
  array (
<<<<<<< HEAD
    'driver' => 'log',
    'host' => 'smtp.gmail.com',
=======
    'driver' => 'mandrill',
    'host' => 'smtp.mandrillapp.com',
>>>>>>> bfa5bd807bb6d18630cf7eb93a38d706625cc53d
    'port' => '587',
    'from' => 
    array (
      'address' => 'info@tuproyecto.com',
      'name' => 'TuProyecto',
    ),
    'encryption' => 'tls',
    'username' => 'info@tuproyecto.com',
    'password' => 'Tupr0y3ct0!.co13',
    'sendmail' => '/usr/sbin/sendmail -bs',
    'pretend' => false,
  ),
  'queue' => 
  array (
    'default' => 'sqs',
    'connections' => 
    array (
      'sync' => 
      array (
        'driver' => 'sync',
      ),
      'database' => 
      array (
        'driver' => 'database',
        'table' => 'jobs',
        'queue' => 'default',
        'expire' => 60,
      ),
      'beanstalkd' => 
      array (
        'driver' => 'beanstalkd',
        'host' => 'localhost',
        'queue' => 'default',
        'ttr' => 60,
      ),
      'sqs' => 
      array (
        'driver' => 'sqs',
        'key' => 'AKIAI45LNQ73LGTDJRPA',
        'secret' => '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',
        'queue' => 'https://sqs.us-west-2.amazonaws.com/867364628170/AdminSQS',
        'region' => 'us-west-2',
      ),
      'iron' => 
      array (
        'driver' => 'iron',
        'host' => 'mq-aws-us-east-1.iron.io',
        'token' => 'your-token',
        'project' => 'your-project-id',
        'queue' => 'your-queue-name',
        'encrypt' => true,
      ),
      'redis' => 
      array (
        'driver' => 'redis',
        'connection' => 'default',
        'queue' => 'default',
        'expire' => 60,
      ),
    ),
    'failed' => 
    array (
      'database' => 'pgsql',
      'table' => 'failed_jobs',
    ),
  ),
  'services' => 
  array (
    'mailgun' => 
    array (
      'domain' => NULL,
      'secret' => NULL,
    ),
    'mandrill' => 
    array (
      'secret' => '7B1KJi4pNOHLWkRLdmMohg',
    ),
    'ses' => 
    array (
      'key' => NULL,
      'secret' => NULL,
      'region' => 'us-east-1',
    ),
    'stripe' => 
    array (
      'model' => 'App\\User',
      'key' => NULL,
      'secret' => NULL,
    ),
  ),
  'session' => 
  array (
    'driver' => 'file',
    'lifetime' => 1440,
    'expire_on_close' => false,
    'encrypt' => false,
<<<<<<< HEAD
    'files' => '/opt/lampp/htdocs/administrator/storage/framework/sessions',
=======
    'files' => '/usr/local/apache/htdocs/administrator/storage/framework/sessions',
>>>>>>> bfa5bd807bb6d18630cf7eb93a38d706625cc53d
    'connection' => NULL,
    'table' => 'sessions',
    'lottery' => 
    array (
      0 => 2,
      1 => 100,
    ),
    'cookie' => '_admin_session',
    'path' => '/',
    'domain' => NULL,
    'secure' => false,
  ),
  'tuproyecto' => 
  array (
    'key' => '1',
    'title' => 'TuProyecto',
    'privacy' => false,
    'noreply' => 'info@tuproyecto.com',
    'secure_domains' => 
    array (
      0 => 'http://redemprendedoresbavaria.net',
      1 => 'http://tuproyecto.com',
      2 => 'http://andidelfuturo.com',
      3 => 'http://emprendedoreslafayette.com',
      4 => 'http://inversionangel.com',
      5 => 'http://seissabana.com',
    ),
    'src_params_separate' => '[.tp.]',
    'header_logo' => 'https://lh3.googleusercontent.com/-LhFQNEyTy3M/VI90FGjAIMI/AAAAAAAAL6k/EiZKL3ywp34/w30-h27-no/TuProyecto_Barra.png',
    'logo' => 'http://static.tuproyecto.com/images/institutions/logo-amarillo-blanco-100x19.png',
    'color' => '#000000',
    'url' => 'http://tuproyecto.com',
    'favicon' => 'http://static.tuproyecto.com/images/institutions/favicon.ico.png',
    'description' => 'Construye TuProyecto. Recibe aportes y opiniones de mentores para llevarlo a una etapa de financiación. Es TuProyecto pero no estas solo.',
    'keywords' => 'emprendimiento,conectividad,innovacion,proyecto,asesoria en proyecto,ayuda en proyecto,financiacion de proyectos,financiacion colectiva,crowdfunding,crowdfunding colombia,apoyo a proyectos',
    'social_image' => 'https://lh5.googleusercontent.com/-cD_824Lu_N4/VKLNUZHJl3I/AAAAAAAAMsE/fVKso0Ngu4c/s611-no/tuproyecto_devs.jpeg',
    'avatar_image' => 'https://s3-us-west-2.amazonaws.com/static.tuproyecto.com/images/general/plataforma-no-profile-image.png',
    'no_image' => 'https://s3-us-west-2.amazonaws.com/static.tuproyecto.com/images/svg/no-image.svg',
    'grecatcha_api_key' => '6LdCY0sUAAAAAHPUA9Yz0uvDTa0Vg9mZKgzmN-uj',
    'grecatcha_secret_key' => '6LdCY0sUAAAAAPC3DD4c5lo7izux5mtIXLgRDqHQ',
    'url_download_aws' => 'https://s3-us-west-2.amazonaws.com/static.tuproyecto.com',
  ),
  'view' => 
  array (
    'paths' => 
    array (
<<<<<<< HEAD
      0 => '/opt/lampp/htdocs/administrator/resources/views',
    ),
    'compiled' => '/opt/lampp/htdocs/administrator/storage/framework/views',
=======
      0 => '/usr/local/apache/htdocs/administrator/resources/views',
    ),
    'compiled' => '/usr/local/apache/htdocs/administrator/storage/framework/views',
>>>>>>> bfa5bd807bb6d18630cf7eb93a38d706625cc53d
  ),
  'image' => 
  array (
    'driver' => 'gd',
  ),
);
