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
        events: {
            'click .confirm-email': 'onConfirmEmail'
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
        * Confirm mail
        */
        onConfirmEmail: function (e) {
            e.preventDefault();
            (new PNotify({
                title: 'Confirmación envío email',
                text: '¿Estas seguro?',
                icon: 'fa fa-envelope-o',
                type: "info",
                hide: false,
                addclass: 'dark',
                confirm: {
                    confirm: true
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                }
            })).get().on('pnotify.confirm', function() {
                // alert('Ok, cool.');
            }).on('pnotify.cancel', function() {
                // alert('Oh ok. Chicken, I see.');
            });
        }

    });

})(jQuery, this, this.document);

