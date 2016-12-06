/**
* Class TurnButtonsView extends of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.TurnButtonsView = Backbone.View.extend({
        className: 'icons-connect',
        template: _.template( ($('#turn-buttons-tpl').html() || '') ),
        events: {
            // 
        },
        parameters: {
            visualizacion_usuario: ''
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            if ( opts !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({},this.parameters, opts.parameters);
            };

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Render
            this.render();
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );


            // delegate events
            $(this.el).off();
            this.delegateEvents({
                'click .confirm-turn': 'onConfirm'
            });

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * Notification Close Confirm
        */
        onConfirm: function (e) {

            e.preventDefault();

            var _this = this;

            turn = $(e.currentTarget).data('turn');

            var msg = turn == true ? 'activar' : 'desactivar';
            (new PNotify({
                title: 'Confirmación',
                text: '¿Estas seguro de '+msg+' la visualización?',
                icon: 'glyphicon glyphicon-question-sign',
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
                },
                addclass: 'stack-modal dark',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false}
            })).get().on('pnotify.confirm', function() {
                _this.onSendEmail(e);
            }).on('pnotify.cancel', function() {
                // 
            });
        },

        /**
        * render modal send mail
        */
        onSendEmail: function (e) {

            e.preventDefault();
            var data = { 
                turn: $(e.currentTarget).data('turn'), 
                codigo_registro_fase_usuario: this.parameters['codigo_registro_fase_usuario'],
                total_evaluation: this.parameters['total_evaluation']
            }
            this.model.save( data, {patch: true, wait:true} );
        },

        /**
        * response server
        * @param Object res
        */
        responseServer: function ( model, resp, opts) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });

            var _this = this;

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                txt = resp.success ? 
                    (resp.message !== undefined ? resp.message : '...')
                    : resp.errors;

            if( _.isObject( resp.errors ) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                txt = listError;
            }
            //complete proccess
            if( resp.success !== undefined ){
                if( resp.success ){
                    new PNotify({
                        title: 'Estado...',
                        text:  txt,
                        type: 'success',
                        addclass: "stack-custom2"

                    });   
                }else{
                   new PNotify({
                        title: 'Oh No!',
                        text: txt
                    });
                }
            } 
        }
    });    

})(jQuery, this, this.document);
