/**
* Class AssignmentJuryItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentJuryItemView = Backbone.View.extend({

        tagName: 'tr',
        template: _.template( ($('#assignment-jury-item-tpl').html() || '') ),
        events: {
            'click .remove-jury': 'onRemove'
        },
        parameters: {
           // 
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
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer ); 
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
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
                        title: 'Procesando..',
                        text:  txt,
                        type: 'success',
                        addclass: "stack-custom2"

                    });
                    window.location.reload();
                }else{
                   new PNotify({
                        title: 'Oh No!',
                        text: txt
                    });
                   setTimeout('document.location.reload()',5000);
                    // window.location.reload();  
                }
            }
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('slow', function (){
                $(this).remove();
            });
        },

        /**
        * Remove element
        */
        onRemove: function (e) {

            e.preventDefault();
            this.model.destroy({
                'processData': true,
                wait: true,
                data: { '_token': $('meta[name="csrf-token"]').attr('content'), codigo_asignacion_jurado: this.model.get('codigo_asignacion_jurado'), codigo_usuario: this.model.get('codigo_usuario') }
            });
        }

    });

})(jQuery, this, this.document);

