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
            this.reportProgramModel = new app.ReportProgramModel();

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, "change:visualizacion_usuario", this.render );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) )

            this.buttonsTurn = this.$('#buttons-turn');
            
            this.reportProgramModel.set({'visualizacion_usuario': this.model.get('visualizacion_usuario')});

            this.turnoffon = new app.TurnButtonsView({
                el: this.buttonsTurn,
                model: this.reportProgramModel,
                parameters: {
                    'correo': this.model.get('correo_electronico'),
                    'codigo_fase': this.model.get('codigo_fase'),
                    'codigo_usuario': this.model.get('codigo_usuario')
                }
            });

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
        }

    });

})(jQuery, this, this.document);

