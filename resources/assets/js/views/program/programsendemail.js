/**
* Class SendEmailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.SendEmailView = Backbone.View.extend({

        el: '#modal-base-sendmail-tp',
        template: _.template( ($('#send-email-tpl').html() || '') ),
        parameters: {
        	'titleConfirm': ''
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {	
        	// extends attributtes
        	_.extend( this.parameters, opts.parameters );

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

        	// Init Attributes
        },

        /*
        * Render View Element
        */
        render: function() {
        	var attributes = {};

            this.$el.find('.content-modal').html( this.template(this.model.toJSON()) );
            // // Change modal title
            this.$el.find('.inner-title-modal').html( this.parameters['titleConfirm'] );
            this.$el.modal('show');

        	// delegate events
        	$(this.el).off();
            this.delegateEvents({
                'submit #form-email-user': 'onConfirm',
                'click .cancel-action': 'onCancel',
            	'click .ui-pnotify-action-button': 'onCancel',

            });

            return this;
        },

        /**
        * Project Close Confirm
        */
        onConfirm: function (e) {

            e.preventDefault();

            var _this = this;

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
                },
                addclass: 'stack-modal dark',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false}
            })).get().on('pnotify.confirm', function() {
                _this.onSendEmail(e);
            }).on('pnotify.cancel', function() {
                _this.onCancel();
            });
        },

        /**
        * render modal send mail
        */
        onSendEmail: function (e) {

            e.preventDefault();
            // this.$el.modal('hide');
            var data = window.Misc.formToJson( e.target );
            // this.$formEdit.find(':submit').addClass('disabled');

            $.post(document.url + Route.route('convocatoria.usuario.correo'), data, this.onSuccessEmail);
        },

        /**
        * success event for email User
        * @param Object res
        */
        onSuccessEmail: function (resp) {

            var _this = this;

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ? 
                    (resp.message !== undefined ? resp.message : '...')
                    : resp.errors;

            if( _.isObject( resp.errors ) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }
            //complete proccess
            if( resp.success !== undefined ){
                if( resp.success ){
                    new PNotify({
                        title: 'Bootstrap Icon',
                        text: 'Mensaje enviadooo',
                        icon: 'glyphicon glyphicon-envelope',
                        addclass: 'success'
                    });
                }else{
                   new PNotify({
                        title: 'Oh No!',
                        text: 'Ocurrio un error',
                        type: 'error'
                    });
                }
                // _this.clearForm( _this.$formEdit );
                // _this.$formEdit.find(':submit').removeClass('disabled');
            } 
        },

        /**
        * render modal send mail
        */
        onCancel: function (e) {
            this.$el.modal('hide');
        }
   });

})(jQuery, this, this.document);
