/**
* Class EvaluationCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EvaluationCreateEditView = Backbone.View.extend({
        el: '#tab_form-questions',
        events: {
            'click #agregar_ev': 'agregarItemEvaluacion'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            // _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }


             // Events Listeners
             this.listenTo( this.model, 'change', this.render );
             this.listenTo( this.model, 'request', this.loadSpinner);
             this.listenTo( this.model, 'sync', this.responseServer);
        },

        /*
        * Render View Element
        */
        render: function() {

        },

        agregarItemEvaluacion: function() {
            console.log('Click en agregarTipoEvaluacionItem');

            // Encuentra el último contenedor y obtén su índice
            var ultimoIndice = $('.item-evaluation-container').length - 1;

            // Clona el último contenedor
            var nuevoContenedor = $('#item-evaluation-' + ultimoIndice).clone();

            // Incrementa el índice y ajusta los identificadores y valores
            var nuevoIndice = ultimoIndice + 1;

            nuevoContenedor.attr('id', 'item-evaluation-' + nuevoIndice);

            // Ajusta los identificadores y valores dentro del contenedor clonado
            nuevoContenedor.find('[name^="tipo_evaluacion_item_"]').attr('name', 'tipo_evaluacion_item_' + nuevoIndice).val('');
            nuevoContenedor.find('[name^="grup_opc_eval_pregunta_"]').attr('name', 'grup_opc_eval_pregunta_' + nuevoIndice).val('');
            nuevoContenedor.find('[name^="porcentaje_item_eval_emprendi_"]').attr('name', 'porcentaje_item_eval_emprendi_' + nuevoIndice).val('');
            // ... Repite para otros campos ...

            // Agrega el nuevo contenedor al final del formulario
            this.$('#form-survey').append(nuevoContenedor);
        },

        /**
        * fires libraries js
        */
        ready: function () {

        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$contentx );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$contentx,
                direct: false
            });
        },



    });
})(jQuery, this, this.document);
