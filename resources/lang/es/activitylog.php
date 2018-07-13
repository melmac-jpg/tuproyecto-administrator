<?php

return [
    'field_change' => '<strong>:field</strong> cambió de :old_value a :new_value',

	'role' => [
		'updated' => 'Rol :title actualizado',
		'created' => 'Rol :title creado',

		'permission' => [
			'created' => 'Se ha asignado el permiso <strong>:display_name</strong> del módulo <strong>:nombre_modulo</strong> al rol :title',
			'deleted' => 'Se ha removido el permiso <strong>:display_name</strong> del módulo <strong>:nombre_modulo</strong> al rol :title'
		]
	],

	'user' => [
		'role' => [
			'created' => 'Se ha asignado el rol <strong>:title</strong> a <a class="blue" href=":user_id">:user</a>',
			'deleted' => 'Se ha removido el rol <strong>:title</strong> a <a class="blue" href=":user_id">:user</a>'
		]
	],

	'mentoring' => [
		'created' => 'Se ha creado la asesoria <strong>No.</strong> <a class="blue">:mentoring</a>'
	]
];
