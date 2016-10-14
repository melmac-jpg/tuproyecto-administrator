/**
* Class ReportSurveyModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {
 
    app.ReportSurveyModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('encuesta.reporte.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {
            // 'visualizacion_usuario': ''        
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){
            
        }
    });

})(this, this.document);
