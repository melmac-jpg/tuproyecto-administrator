(function () {

    var laroute = (function () {

        var routes = {

            absolute: false,
            rootUrl: 'http://localhost',
            routes : [{"host":null,"methods":["POST"],"uri":"auth\/login","name":"auth.login","action":"App\Http\Controllers\Auth\AuthController@postLogin"},{"host":null,"methods":["GET","HEAD"],"uri":"auth\/logout","name":"auth.logout","action":"App\Http\Controllers\Auth\AuthController@getLogout"},{"host":null,"methods":["GET","HEAD"],"uri":"auth\/login","name":"login","action":"App\Http\Controllers\Auth\AuthController@getLogin"},{"host":null,"methods":["GET","HEAD"],"uri":"\/","name":"dashboard","action":"App\Http\Controllers\Auth\AuthController@dashboard"},{"host":null,"methods":["GET","HEAD"],"uri":"valid","name":"usuario.valid.email","action":"App\Http\Controllers\UsuarioController@verifyEmail"},{"host":null,"methods":["GET","HEAD"],"uri":"menu","name":"menu.index","action":"App\Http\Controllers\MenuController@index"},{"host":null,"methods":["DELETE"],"uri":"menu\/{menu}","name":"menu.destroy","action":"App\Http\Controllers\MenuController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/exportar","name":"usuario.exportar","action":"App\Http\Controllers\UsuarioController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/rol","name":"usuario.rol.index","action":"App\Http\Controllers\RolUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"usuario\/rol","name":"usuario.rol.store","action":"App\Http\Controllers\RolUsuarioController@store"},{"host":null,"methods":["DELETE"],"uri":"usuario\/rol\/{rol}","name":"usuario.rol.destroy","action":"App\Http\Controllers\RolUsuarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario","name":"usuario.index","action":"App\Http\Controllers\UsuarioController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/{usuario}","name":"usuario.show","action":"App\Http\Controllers\UsuarioController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/usuario","name":"rol.usuario.index","action":"App\Http\Controllers\UsuarioRolController@index"},{"host":null,"methods":["POST"],"uri":"rol\/usuario","name":"rol.usuario.store","action":"App\Http\Controllers\UsuarioRolController@store"},{"host":null,"methods":["DELETE"],"uri":"rol\/usuario\/{usuario}","name":"rol.usuario.destroy","action":"App\Http\Controllers\UsuarioRolController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/permiso","name":"rol.permiso.index","action":"App\Http\Controllers\PermisoModuloController@index"},{"host":null,"methods":["POST"],"uri":"rol\/permiso","name":"rol.permiso.store","action":"App\Http\Controllers\PermisoModuloController@store"},{"host":null,"methods":["DELETE"],"uri":"rol\/permiso\/{permiso}","name":"rol.permiso.destroy","action":"App\Http\Controllers\PermisoModuloController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"rol","name":"rol.index","action":"App\Http\Controllers\RolController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/create","name":"rol.create","action":"App\Http\Controllers\RolController@create"},{"host":null,"methods":["POST"],"uri":"rol","name":"rol.store","action":"App\Http\Controllers\RolController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/{rol}","name":"rol.show","action":"App\Http\Controllers\RolController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/{rol}\/edit","name":"rol.edit","action":"App\Http\Controllers\RolController@edit"},{"host":null,"methods":["PUT"],"uri":"rol\/{rol}","name":"rol.update","action":"App\Http\Controllers\RolController@update"},{"host":null,"methods":["PATCH"],"uri":"rol\/{rol}","name":null,"action":"App\Http\Controllers\RolController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/categories","name":"categoria.categories","action":"App\Http\Controllers\CategoriaCanalController@categories"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/usuario","name":"comunidad.canal.usuario.index","action":"App\Http\Controllers\CanalUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"comunidad\/canal\/usuario","name":"comunidad.canal.usuario.store","action":"App\Http\Controllers\CanalUsuarioController@store"},{"host":null,"methods":["DELETE"],"uri":"comunidad\/canal\/usuario\/{usuario}","name":"comunidad.canal.usuario.destroy","action":"App\Http\Controllers\CanalUsuarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria","name":"comunidad.categoria.index","action":"App\Http\Controllers\CategoriaCanalController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/create","name":"comunidad.categoria.create","action":"App\Http\Controllers\CategoriaCanalController@create"},{"host":null,"methods":["POST"],"uri":"comunidad\/categoria","name":"comunidad.categoria.store","action":"App\Http\Controllers\CategoriaCanalController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/{categoria}","name":"comunidad.categoria.show","action":"App\Http\Controllers\CategoriaCanalController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/{categoria}\/edit","name":"comunidad.categoria.edit","action":"App\Http\Controllers\CategoriaCanalController@edit"},{"host":null,"methods":["PUT"],"uri":"comunidad\/categoria\/{categoria}","name":"comunidad.categoria.update","action":"App\Http\Controllers\CategoriaCanalController@update"},{"host":null,"methods":["PATCH"],"uri":"comunidad\/categoria\/{categoria}","name":null,"action":"App\Http\Controllers\CategoriaCanalController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal","name":"comunidad.canal.index","action":"App\Http\Controllers\CanalController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/create","name":"comunidad.canal.create","action":"App\Http\Controllers\CanalController@create"},{"host":null,"methods":["POST"],"uri":"comunidad\/canal","name":"comunidad.canal.store","action":"App\Http\Controllers\CanalController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/{canal}","name":"comunidad.canal.show","action":"App\Http\Controllers\CanalController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/{canal}\/edit","name":"comunidad.canal.edit","action":"App\Http\Controllers\CanalController@edit"},{"host":null,"methods":["PUT"],"uri":"comunidad\/canal\/{canal}","name":"comunidad.canal.update","action":"App\Http\Controllers\CanalController@update"},{"host":null,"methods":["PATCH"],"uri":"comunidad\/canal\/{canal}","name":null,"action":"App\Http\Controllers\CanalController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/discusion","name":"mentoria.discusion.index","action":"App\Http\Controllers\DiscusionMentoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria","name":"mentoria.index","action":"App\Http\Controllers\AsesoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/{mentoria}","name":"mentoria.show","action":"App\Http\Controllers\AsesoriaController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador\/exportar\/{register}","name":"documentador.exportar","action":"App\Http\Controllers\DocumentadorController@exportar"},{"host":null,"methods":["POST"],"uri":"convocatoria\/fase\/orden","name":"convocatoria.fase.orden","action":"App\Http\Controllers\FaseController@order"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador","name":"convocatoria.fase.documentador.index","action":"App\Http\Controllers\DocumentadorController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador\/{documentador}","name":"convocatoria.fase.documentador.show","action":"App\Http\Controllers\DocumentadorController@show"},{"host":null,"methods":["PUT"],"uri":"convocatoria\/fase\/documentador\/{documentador}","name":"convocatoria.fase.documentador.update","action":"App\Http\Controllers\DocumentadorController@update"},{"host":null,"methods":["PATCH"],"uri":"convocatoria\/fase\/documentador\/{documentador}","name":null,"action":"App\Http\Controllers\DocumentadorController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/compromiso","name":"convocatoria.fase.compromiso.index","action":"App\Http\Controllers\CartaCompromisoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/compromiso\/{compromiso}","name":"convocatoria.fase.compromiso.show","action":"App\Http\Controllers\CartaCompromisoController@show"},{"host":null,"methods":["PUT"],"uri":"convocatoria\/fase\/compromiso\/{compromiso}","name":"convocatoria.fase.compromiso.update","action":"App\Http\Controllers\CartaCompromisoController@update"},{"host":null,"methods":["PATCH"],"uri":"convocatoria\/fase\/compromiso\/{compromiso}","name":null,"action":"App\Http\Controllers\CartaCompromisoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase","name":"convocatoria.fase.index","action":"App\Http\Controllers\FaseController@index"},{"host":null,"methods":["POST"],"uri":"convocatoria\/fase","name":"convocatoria.fase.store","action":"App\Http\Controllers\FaseController@store"},{"host":null,"methods":["PUT"],"uri":"convocatoria\/fase\/{fase}","name":"convocatoria.fase.update","action":"App\Http\Controllers\FaseController@update"},{"host":null,"methods":["PATCH"],"uri":"convocatoria\/fase\/{fase}","name":null,"action":"App\Http\Controllers\FaseController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/usuario","name":"convocatoria.usuario.index","action":"App\Http\Controllers\FaseUsuarioController@index"},{"host":null,"methods":["PUT"],"uri":"convocatoria\/usuario\/{usuario}","name":"convocatoria.usuario.update","action":"App\Http\Controllers\FaseUsuarioController@update"},{"host":null,"methods":["PATCH"],"uri":"convocatoria\/usuario\/{usuario}","name":null,"action":"App\Http\Controllers\FaseUsuarioController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/reporte","name":"convocatoria.reporte.index","action":"App\Http\Controllers\Reportes\ConvocatoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria","name":"convocatoria.index","action":"App\Http\Controllers\ConvocatoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/create","name":"convocatoria.create","action":"App\Http\Controllers\ConvocatoriaController@create"},{"host":null,"methods":["POST"],"uri":"convocatoria","name":"convocatoria.store","action":"App\Http\Controllers\ConvocatoriaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/{convocatoria}","name":"convocatoria.show","action":"App\Http\Controllers\ConvocatoriaController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/{convocatoria}\/edit","name":"convocatoria.edit","action":"App\Http\Controllers\ConvocatoriaController@edit"},{"host":null,"methods":["PUT"],"uri":"convocatoria\/{convocatoria}","name":"convocatoria.update","action":"App\Http\Controllers\ConvocatoriaController@update"},{"host":null,"methods":["PATCH"],"uri":"convocatoria\/{convocatoria}","name":null,"action":"App\Http\Controllers\ConvocatoriaController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"categoriaproducto","name":"categoriaproducto.index","action":"App\Http\Controllers\CategoriaProductoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"resultadoevaluacion","name":"resultadoevaluacion.index","action":"App\Http\Controllers\ResultadoEvaluacionController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/emprendimiento","name":"evaluacion.emprendimiento","action":"App\Http\Controllers\EvaluacionEmprendimientoController@evaluations"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/exportar","name":"evaluacion.exportar","action":"App\Http\Controllers\EvaluacionEmprendimientoController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/asignacion","name":"evaluacion.asignacion.index","action":"App\Http\Controllers\AsignacionJuradoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/asignacion\/{asignacion}","name":"evaluacion.asignacion.show","action":"App\Http\Controllers\AsignacionJuradoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion","name":"evaluacion.index","action":"App\Http\Controllers\EvaluacionEmprendimientoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/{evaluacion}","name":"evaluacion.show","action":"App\Http\Controllers\EvaluacionEmprendimientoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"encuesta","name":"encuesta.index","action":"App\Http\Controllers\EncuestaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"encuesta\/{encuesta}","name":"encuesta.show","action":"App\Http\Controllers\EncuestaController@show"},{"host":null,"methods":["POST"],"uri":"curso\/tema\/contenido\/orden","name":"curso.tema.contenido.orden","action":"App\Http\Controllers\ContenidoCursoController@order"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/tema\/contenido","name":"curso.tema.contenido.index","action":"App\Http\Controllers\ContenidoCursoController@index"},{"host":null,"methods":["POST"],"uri":"curso\/tema\/contenido","name":"curso.tema.contenido.store","action":"App\Http\Controllers\ContenidoCursoController@store"},{"host":null,"methods":["PUT"],"uri":"curso\/tema\/contenido\/{contenido}","name":"curso.tema.contenido.update","action":"App\Http\Controllers\ContenidoCursoController@update"},{"host":null,"methods":["PATCH"],"uri":"curso\/tema\/contenido\/{contenido}","name":null,"action":"App\Http\Controllers\ContenidoCursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/tema","name":"curso.tema.index","action":"App\Http\Controllers\TemaCursoController@index"},{"host":null,"methods":["POST"],"uri":"curso\/tema","name":"curso.tema.store","action":"App\Http\Controllers\TemaCursoController@store"},{"host":null,"methods":["PUT"],"uri":"curso\/tema\/{tema}","name":"curso.tema.update","action":"App\Http\Controllers\TemaCursoController@update"},{"host":null,"methods":["PATCH"],"uri":"curso\/tema\/{tema}","name":null,"action":"App\Http\Controllers\TemaCursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"curso","name":"curso.index","action":"App\Http\Controllers\CursoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/create","name":"curso.create","action":"App\Http\Controllers\CursoController@create"},{"host":null,"methods":["POST"],"uri":"curso","name":"curso.store","action":"App\Http\Controllers\CursoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/{curso}","name":"curso.show","action":"App\Http\Controllers\CursoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/{curso}\/edit","name":"curso.edit","action":"App\Http\Controllers\CursoController@edit"},{"host":null,"methods":["PUT"],"uri":"curso\/{curso}","name":"curso.update","action":"App\Http\Controllers\CursoController@update"},{"host":null,"methods":["PATCH"],"uri":"curso\/{curso}","name":null,"action":"App\Http\Controllers\CursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido","name":"contenido.index","action":"App\Http\Controllers\ContenidoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/create","name":"contenido.create","action":"App\Http\Controllers\ContenidoController@create"},{"host":null,"methods":["POST"],"uri":"contenido","name":"contenido.store","action":"App\Http\Controllers\ContenidoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/{contenido}","name":"contenido.show","action":"App\Http\Controllers\ContenidoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/{contenido}\/edit","name":"contenido.edit","action":"App\Http\Controllers\ContenidoController@edit"},{"host":null,"methods":["PUT"],"uri":"contenido\/{contenido}","name":"contenido.update","action":"App\Http\Controllers\ContenidoController@update"},{"host":null,"methods":["PATCH"],"uri":"contenido\/{contenido}","name":null,"action":"App\Http\Controllers\ContenidoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"contenidocanal","name":"contenidocanal.index","action":"App\Http\Controllers\ContenidoCanalController@index"},{"host":null,"methods":["POST"],"uri":"contenidocanal","name":"contenidocanal.store","action":"App\Http\Controllers\ContenidoCanalController@store"},{"host":null,"methods":["DELETE"],"uri":"contenidocanal\/{contenidocanal}","name":"contenidocanal.destroy","action":"App\Http\Controllers\ContenidoCanalController@destroy"},{"host":null,"methods":["POST"],"uri":"file\/temp","name":"file.temp","action":"App\Http\Controllers\FileController@temp"},{"host":null,"methods":["POST"],"uri":"file\/crop","name":"file.crop","action":"App\Http\Controllers\FileController@crop"},{"host":null,"methods":["POST"],"uri":"file\/upload","name":"file.upload","action":"App\Http\Controllers\FileController@upload"},{"host":null,"methods":["GET","HEAD"],"uri":"adjunto\/documentador","name":"adjunto.documentador.index","action":"App\Http\Controllers\AdjuntoDocumentadorController@index"},{"host":null,"methods":["POST"],"uri":"adjunto\/documentador","name":"adjunto.documentador.store","action":"App\Http\Controllers\AdjuntoDocumentadorController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/exportar\/{acuerdo}","name":"transacciones.acuerdo.exportar","action":"App\Http\Controllers\AcuerdoCompraController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/actividad","name":"marketplace.transacciones.acuerdo.actividad.index","action":"App\Http\Controllers\ActividadAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/actividad","name":"marketplace.transacciones.acuerdo.actividad.store","action":"App\Http\Controllers\ActividadAcuerdoController@store"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/acuerdo\/actividad\/{actividad}","name":"marketplace.transacciones.acuerdo.actividad.update","action":"App\Http\Controllers\ActividadAcuerdoController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/actividad\/{actividad}","name":null,"action":"App\Http\Controllers\ActividadAcuerdoController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/actividad\/{actividad}","name":"marketplace.transacciones.acuerdo.actividad.destroy","action":"App\Http\Controllers\ActividadAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/entregable","name":"marketplace.transacciones.acuerdo.entregable.index","action":"App\Http\Controllers\EntregableAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/entregable","name":"marketplace.transacciones.acuerdo.entregable.store","action":"App\Http\Controllers\EntregableAcuerdoController@store"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/acuerdo\/entregable\/{entregable}","name":"marketplace.transacciones.acuerdo.entregable.update","action":"App\Http\Controllers\EntregableAcuerdoController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/entregable\/{entregable}","name":null,"action":"App\Http\Controllers\EntregableAcuerdoController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/entregable\/{entregable}","name":"marketplace.transacciones.acuerdo.entregable.destroy","action":"App\Http\Controllers\EntregableAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/usuario","name":"marketplace.transacciones.acuerdo.usuario.index","action":"App\Http\Controllers\UsuarioAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/usuario","name":"marketplace.transacciones.acuerdo.usuario.store","action":"App\Http\Controllers\UsuarioAcuerdoController@store"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/acuerdo\/usuario\/{usuario}","name":"marketplace.transacciones.acuerdo.usuario.update","action":"App\Http\Controllers\UsuarioAcuerdoController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/usuario\/{usuario}","name":null,"action":"App\Http\Controllers\UsuarioAcuerdoController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/usuario\/{usuario}","name":"marketplace.transacciones.acuerdo.usuario.destroy","action":"App\Http\Controllers\UsuarioAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/empresario","name":"marketplace.transacciones.acuerdo.empresario.index","action":"App\Http\Controllers\UsuarioEmpresarioController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/empresario","name":"marketplace.transacciones.acuerdo.empresario.store","action":"App\Http\Controllers\UsuarioEmpresarioController@store"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/acuerdo\/empresario\/{empresario}","name":"marketplace.transacciones.acuerdo.empresario.update","action":"App\Http\Controllers\UsuarioEmpresarioController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/empresario\/{empresario}","name":null,"action":"App\Http\Controllers\UsuarioEmpresarioController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/empresario\/{empresario}","name":"marketplace.transacciones.acuerdo.empresario.destroy","action":"App\Http\Controllers\UsuarioEmpresarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/discusion","name":"marketplace.transacciones.discusion.index","action":"App\Http\Controllers\DiscusionAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/discusion","name":"marketplace.transacciones.discusion.store","action":"App\Http\Controllers\DiscusionAcuerdoController@store"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/discusion\/{discusion}","name":"marketplace.transacciones.discusion.destroy","action":"App\Http\Controllers\DiscusionAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo","name":"marketplace.transacciones.acuerdo.index","action":"App\Http\Controllers\AcuerdoCompraController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo","name":"marketplace.transacciones.acuerdo.store","action":"App\Http\Controllers\AcuerdoCompraController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/{acuerdo}","name":"marketplace.transacciones.acuerdo.show","action":"App\Http\Controllers\AcuerdoCompraController@show"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/acuerdo\/{acuerdo}","name":"marketplace.transacciones.acuerdo.update","action":"App\Http\Controllers\AcuerdoCompraController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/{acuerdo}","name":null,"action":"App\Http\Controllers\AcuerdoCompraController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/evaluacion","name":"marketplace.transacciones.evaluacion.index","action":"App\Http\Controllers\EvaluacionCompraController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/evaluacion\/{evaluacion}","name":"marketplace.transacciones.evaluacion.show","action":"App\Http\Controllers\EvaluacionCompraController@show"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/evaluacion\/{evaluacion}","name":"marketplace.transacciones.evaluacion.update","action":"App\Http\Controllers\EvaluacionCompraController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/evaluacion\/{evaluacion}","name":null,"action":"App\Http\Controllers\EvaluacionCompraController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/exportar","name":"marketplace.transacciones.exportar","action":"App\Http\Controllers\CompraController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones","name":"marketplace.transacciones.index","action":"App\Http\Controllers\CompraController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/compra","name":"marketplace.compra.index","action":"App\Http\Controllers\CompraController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/compra","name":"marketplace.compra.store","action":"App\Http\Controllers\CompraController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/compra\/{compra}","name":"marketplace.compra.show","action":"App\Http\Controllers\CompraController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/exportar","name":"marketplace.exportar","action":"App\Http\Controllers\ProductoController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/vouchers","name":"marketplace.vouchers.index","action":"App\Http\Controllers\DetalleVoucherController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/vouchers\/{vouchers}","name":"marketplace.vouchers.show","action":"App\Http\Controllers\DetalleVoucherController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/asignaciones","name":"marketplace.asignaciones.index","action":"App\Http\Controllers\AsignacionMarketplaceController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/asignaciones","name":"marketplace.asignaciones.store","action":"App\Http\Controllers\AsignacionMarketplaceController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/asignaciones\/{asignaciones}","name":"marketplace.asignaciones.show","action":"App\Http\Controllers\AsignacionMarketplaceController@show"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/asignaciones\/{asignaciones}","name":"marketplace.asignaciones.destroy","action":"App\Http\Controllers\AsignacionMarketplaceController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace","name":"marketplace.index","action":"App\Http\Controllers\ProductoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/{marketplace}","name":"marketplace.show","action":"App\Http\Controllers\ProductoController@show"},{"host":null,"methods":["PUT"],"uri":"marketplace\/{marketplace}","name":"marketplace.update","action":"App\Http\Controllers\ProductoController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/{marketplace}","name":null,"action":"App\Http\Controllers\ProductoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"asignacion","name":"asignacion.index","action":"App\Http\Controllers\AsignacionController@index"},{"host":null,"methods":["POST"],"uri":"asignacion","name":"asignacion.store","action":"App\Http\Controllers\AsignacionController@store"},{"host":null,"methods":["PUT"],"uri":"asignacion\/{asignacion}","name":"asignacion.update","action":"App\Http\Controllers\AsignacionController@update"},{"host":null,"methods":["PATCH"],"uri":"asignacion\/{asignacion}","name":null,"action":"App\Http\Controllers\AsignacionController@update"},{"host":null,"methods":["DELETE"],"uri":"asignacion\/{asignacion}","name":"asignacion.destroy","action":"App\Http\Controllers\AsignacionController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"discusion\/comentario","name":"discusion.comentario.index","action":"App\Http\Controllers\ComentarioDiscusionController@index"},{"host":null,"methods":["POST"],"uri":"discusion\/comentario","name":"discusion.comentario.store","action":"App\Http\Controllers\ComentarioDiscusionController@store"},{"host":null,"methods":["DELETE"],"uri":"discusion\/comentario\/{comentario}","name":"discusion.comentario.destroy","action":"App\Http\Controllers\ComentarioDiscusionController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"voucher","name":"voucher.index","action":"App\Http\Controllers\VoucherController@index"},{"host":null,"methods":["POST"],"uri":"voucher","name":"voucher.store","action":"App\Http\Controllers\VoucherController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/monitoreo12","name":"reportes.monitoreo12.index","action":"App\Http\Controllers\Reportes\Monitoreo12Controller@index"},{"host":null,"methods":["POST"],"uri":"reportes\/monitoreo12","name":"reportes.monitoreo12.store","action":"App\Http\Controllers\Reportes\Monitoreo12Controller@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/monitoreo","name":"reportes.monitoreo.index","action":"App\Http\Controllers\Reportes\MonitoreoController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/monitoreo","name":"reportes.monitoreo.store","action":"App\Http\Controllers\Reportes\MonitoreoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/seguimiento","name":"reportes.seguimiento.index","action":"App\Http\Controllers\Reportes\SeguimientoConvocatoriaController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/seguimiento","name":"reportes.seguimiento.store","action":"App\Http\Controllers\Reportes\SeguimientoConvocatoriaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/votos","name":"reportes.votos.index","action":"App\Http\Controllers\Reportes\VotoController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/votos","name":"reportes.votos.store","action":"App\Http\Controllers\Reportes\VotoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"ciudades","name":"ciudades.index","action":"App\Http\Controllers\CiudadController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"privacidad","name":"privacidad.index","action":"App\Http\Controllers\PrivacidadContenidoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/version","name":"formulario.version.index","action":"App\Http\Controllers\VersionFormularioController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/version","name":"formulario.version.store","action":"App\Http\Controllers\VersionFormularioController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/pregunta","name":"formulario.pregunta.index","action":"App\Http\Controllers\PreguntaFormularioController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/pregunta","name":"formulario.pregunta.store","action":"App\Http\Controllers\PreguntaFormularioController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario","name":"formulario.index","action":"App\Http\Controllers\FormularioController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/create","name":"formulario.create","action":"App\Http\Controllers\FormularioController@create"},{"host":null,"methods":["POST"],"uri":"formulario","name":"formulario.store","action":"App\Http\Controllers\FormularioController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/{formulario}","name":"formulario.show","action":"App\Http\Controllers\FormularioController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/{formulario}\/edit","name":"formulario.edit","action":"App\Http\Controllers\FormularioController@edit"},{"host":null,"methods":["PUT"],"uri":"formulario\/{formulario}","name":"formulario.update","action":"App\Http\Controllers\FormularioController@update"},{"host":null,"methods":["PATCH"],"uri":"formulario\/{formulario}","name":null,"action":"App\Http\Controllers\FormularioController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"notificacion\/output","name":"notificacion.output.index","action":"App\Http\Controllers\NotificacionOutputController@index"},{"host":null,"methods":["POST"],"uri":"notificacion\/output","name":"notificacion.output.store","action":"App\Http\Controllers\NotificacionOutputController@store"}],
            prefix: '',

            route : function (name, parameters, route) {
                route = route || this.getByName(name);

                if ( ! route ) {
                    return undefined;
                }

                return this.toRoute(route, parameters);
            },

            url: function (url, parameters) {
                parameters = parameters || [];

                var uri = url + '/' + parameters.join('/');

                return this.getCorrectUrl(uri);
            },

            toRoute : function (route, parameters) {
                var uri = this.replaceNamedParameters(route.uri, parameters);
                var qs  = this.getRouteQueryString(parameters);

                if (this.absolute && this.isOtherHost(route)){
                    return "//" + route.host + "/" + uri + qs;
                }

                return this.getCorrectUrl(uri + qs);
            },

            isOtherHost: function (route){
                return route.host && route.host != window.location.hostname;
            },

            replaceNamedParameters : function (uri, parameters) {
                uri = uri.replace(/\{(.*?)\??\}/g, function(match, key) {
                    if (parameters.hasOwnProperty(key)) {
                        var value = parameters[key];
                        delete parameters[key];
                        return value;
                    } else {
                        return match;
                    }
                });

                // Strip out any optional parameters that were not given
                uri = uri.replace(/\/\{.*?\?\}/g, '');

                return uri;
            },

            getRouteQueryString : function (parameters) {
                var qs = [];
                for (var key in parameters) {
                    if (parameters.hasOwnProperty(key)) {
                        qs.push(key + '=' + parameters[key]);
                    }
                }

                if (qs.length < 1) {
                    return '';
                }

                return '?' + qs.join('&');
            },

            getByName : function (name) {
                for (var key in this.routes) {
                    if (this.routes.hasOwnProperty(key) && this.routes[key].name === name) {
                        return this.routes[key];
                    }
                }
            },

            getByAction : function(action) {
                for (var key in this.routes) {
                    if (this.routes.hasOwnProperty(key) && this.routes[key].action === action) {
                        return this.routes[key];
                    }
                }
            },

            getCorrectUrl: function (uri) {
                var url = this.prefix + '/' + uri.replace(/^\/?/, '');

                if ( ! this.absolute) {
                    return url;
                }

                return this.rootUrl.replace('/\/?$/', '') + url;
            }
        };

        var getLinkAttributes = function(attributes) {
            if ( ! attributes) {
                return '';
            }

            var attrs = [];
            for (var key in attributes) {
                if (attributes.hasOwnProperty(key)) {
                    attrs.push(key + '="' + attributes[key] + '"');
                }
            }

            return attrs.join(' ');
        };

        var getHtmlLink = function (url, title, attributes) {
            title      = title || url;
            attributes = getLinkAttributes(attributes);

            return '<a href="' + url + '" ' + attributes + '>' + title + '</a>';
        };

        return {
            // Generate a url for a given controller action.
            // Route.action('HomeController@getIndex', [params = {}])
            action : function (name, parameters) {
                parameters = parameters || {};

                return routes.route(name, parameters, routes.getByAction(name));
            },

            // Generate a url for a given named route.
            // Route.route('routeName', [params = {}])
            route : function (route, parameters) {
                parameters = parameters || {};

                return routes.route(route, parameters);
            },

            // Generate a fully qualified URL to the given path.
            // Route.route('url', [params = {}])
            url : function (route, parameters) {
                parameters = parameters || {};

                return routes.url(route, parameters);
            },

            // Generate a html link to the given url.
            // Route.link_to('foo/bar', [title = url], [attributes = {}])
            link_to : function (url, title, attributes) {
                url = this.url(url);

                return getHtmlLink(url, title, attributes);
            },

            // Generate a html link to the given route.
            // Route.link_to_route('route.name', [title=url], [parameters = {}], [attributes = {}])
            link_to_route : function (route, title, parameters, attributes) {
                var url = this.route(route, parameters);

                return getHtmlLink(url, title, attributes);
            },

            // Generate a html link to the given controller action.
            // Route.link_to_action('HomeController@getIndex', [title=url], [parameters = {}], [attributes = {}])
            link_to_action : function(action, title, parameters, attributes) {
                var url = this.action(action, parameters);

                return getHtmlLink(url, title, attributes);
            }

        };

    }).call(this);

    /**
     * Expose the class either via AMD, CommonJS or the global object
     */
    if (typeof define === 'function' && define.amd) {
        define(function () {
            return laroute;
        });
    }
    else if (typeof module === 'object' && module.exports){
        module.exports = laroute;
    }
    else {
        window.Route = laroute;
    }

}).call(this);

