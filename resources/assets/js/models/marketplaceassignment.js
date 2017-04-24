/**
* Class MarketplaceAssignmentModel extends of Backbone Model
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MarketplaceAssignmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.asignaciones.index') );
        },
        idAttribute: 'codigo_asignacion_mp',
        defaults: {
            'codigo_registro_fase_usuario' : 0,
            'fecha_asignacion_mp' : '',
            'nombre_usuario' : '',
            'codigo_registro_fase_usuario': 0
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        }
    });

})(this, this.document);
