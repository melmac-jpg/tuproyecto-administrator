/**
* Class MenuHideView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MenuHideView = Backbone.View.extend({

        el: '#menu-content',
        template: _.template( ($('#menu-confirm-hide-tpl').html() || '') ),
        parameters: {
            'titleConfirm': 'Eliminar Menu'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render','onConfirm');   
            // Init Attributes
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {};
            // this.$el.find('.content-modal').html( this.template(attributes) );

            // Change modal title
            // this.$el.find('.inner-title-modal').html( this.parameters['titleConfirm'] );
            // this.$el.modal('show');
            // delegate events
            $(this.el).off();
            // this.delegateEvents({
            //     'click .confirm-action': 'onConfirm'
            // });
            var retorno;

            new PNotify({
                    title: 'Eliminar Menu',
                    text: this.template(attributes),
                    icon: 'glyphicon glyphicon-question-sign',
                    hide: false,
                    confirm: {
                        confirm: true,
                        buttons:[{
                            text: "Confirmar", 
                            addClass: "confirm-action", 
                            // promptTrigger: true, 
                            click: this.onConfirm()
                        },{
                           text: "Cancelar"
                           // addClass: "", 
                           // click: function(notice){ 
                           // notice.remove(); 
                           // // notice.get().trigger("pnotify.cancel", notice); 
                           //  }
                        }]
                    },
                    buttons: {
                        closer: false,
                        sticker: false
                    },
                    history: {
                        history: false
                    },
                    addclass: 'stack-modal',
                    stack: {'dir1': 'down', 'dir2': 'right', 'modal': true}
                }).get().on('pnotify.confirm', function(){
                    retorno = true 
                }).on('pnotify.cancel', function(){
                    retorno = false
                });


            return this;
        },

        /**
        * Menu cancel hide
        */
        onCancel: function (e) {
            e.preventDefault();
            console.log( 'cancel' );
            // this.$el.modal('hide');
        },

        /**
        * Menu confirm hide
        */
        onConfirm: function (e) {

            console.log( 'entro' );
            // e.preventDefault();
            // this.$el.modal('hide');
            this.model.destroy({
                processData: true,
                wait: true,
                data: {
                    '_token': $('meta[name="csrf-token"]').attr('content') 
                }
            });
        }
   });

})(jQuery, this, this.document);