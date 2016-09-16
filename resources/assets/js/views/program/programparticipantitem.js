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
            'click .modal-email': 'onModalSendEmail',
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
            this.$modalSendmail = $('#modal-base-sendmail-tp');

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) )

            this.sendEmailView = new app.SendEmailView({
                model:this.model,
                parameters: {
                   'titleConfirm' : 'Envío email'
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
        },

        /**
        * render modal send mail
        */
        onModalSendEmail: function (e) {

            e.preventDefault();
            this.sendEmailView.render();
        }

    });

})(jQuery, this, this.document);

