/**
* Class CourseModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CourseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('curso.index') );
        },
        idAttribute: 'codigo_curso',
        defaults: {
            'nombre_curso': '',
            'descripcion_curso': '',
            'imagen_curso' : '',
            'url_curso': '',
            'url_categoria_curso': '',
            'url_tipo_curso': '',
            'url_externa_curso': '',
            'codigo_orientacion_curso': '',
            'fecha_apertura_curso': '',
            'fecha_cierre_curso': '',
            'inscripcion': '',
            'porcentaje_progreso': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);
