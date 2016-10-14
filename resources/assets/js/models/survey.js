/**
* Class SurveyModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.SurveyModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('encuesta.index') );
        },
        idAttribute: 'codigo_encuesta',
        defaults: {
            'url_encuesta': '',
            'nombre_encuesta': '',
            'fecha_encuesta': '',
            'reference_encuesta': '',
            'redirect_to': '',
            'preguntas': [],
            'agrupaciones': [],
            'label_finalizar': '',
            'color_fondo_encuesta': '',
            'color_encuesta': '',
            'imagen_encuesta': '',
            'codigo_usuario': 0,
            'cancelar_encuesta': false,
            'preguardado_encuesta': false
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model options
        */
        initialize: function(attrs, opts){
            //Init attributes

            //Events Listener
        },

        /**
        * validate attributes model in the change
        * @param Object attrs. modified attributes model
        */
        validate: function (attrs) {
            // 
        }
    });

})(this, this.document);
