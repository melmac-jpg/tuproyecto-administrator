/**
* Class ProgramParticipantItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramParticipantItemView = Backbone.View.extend({

        tagName: 'tr',
        template: _.template( ($('#participant-program-item-tpl').html() || '') ),
        templateMail: _.template( ($('#send-email-tpl').html() || '') ),
        events: {
            // 
        },
        parameters: {
            search_phase: '',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */ 
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            //Init Attributes

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, "change:codigo_estado", this.remove );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) )

            this.buttonsTurn = this.$('#buttons-turn');
            
            this.model.set({'visualizacion_usuario': this.model.get('visualizacion_usuario')});

            if(this.parameters['search_phase'] != window._tp.getPhases['general']){

                this.turnoffon = new app.TurnButtonsView({
                    el: this.buttonsTurn,
                    model: this.model,
                    parameters: {
                        'codigo_registro_fase_usuario': this.model.get('codigo_registro_fase_usuario'),
                        'total_evaluation': this.model.get('total_evaluation')
                    }
                });
            }    

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function (target, resp, opts) {
            
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('slow', function (){
                $(this).remove();
            });
        }

    });

})(jQuery, this, this.document);

