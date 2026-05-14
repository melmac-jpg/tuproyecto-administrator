<?php

use Aws\Laravel\AwsServiceProvider;

return [

    /*
    |--------------------------------------------------------------------------
    | AWS SDK Configuration
    |--------------------------------------------------------------------------
    |
    | The configuration options set in this file will be passed directly to the
    | `Aws\Sdk` object, from which all client objects are created. The minimum
    | required options are declared here, but the full set of possible options
    | are documented at:
    | http://docs.aws.amazon.com/aws-sdk-php/v3/guide/guide/configuration.html
    |
    */
    'region' => env('AWS_REGION', 'us-west-2'),
    'version' => 'latest',
    'endpoint' => env('AWS_ENDPOINT'),
    'use_path_style_endpoint' => env('AWS_USE_PATH_STYLE_ENDPOINT', false),
    'ua_append' => [
        'L5MOD/' . AwsServiceProvider::VERSION,
    ],

    'credentials' => [
        'key'    => env('AWS_BUCKET_KEY','AKIAY4SNKXXZPEMCUJNS'),
        'secret' => env('AWS_BUCKET_SECRET', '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'),
    ]
];
