/**
* Class FormSampleWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormSampleWindow = Backbone.View.extend({
        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy'
		},
        parameters: {
            data: {},
            title: '',
            edit: false,
            template: '',
            dataFilter: {},
            currentMadurez: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters );
            }

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();
            console.log(attributes);
            this.$el.find('.modal-title').html(this.parameters.title);
            this.$el.find('.content-modal').html(this.parameters.template( attributes ));
            this.$el.modal("show").removeAttr('tabindex');

            console.log(this.parameters.currentMadurez);

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function'){
                window.initComponent.autosizeTrigger();
            }
        },

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            window.Misc.setSpinner( this.$el );

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );

            _.extend(data, this.parameters);

            console.log(this.parameters.currentMadurez)

            if (this.parameters.currentMadurez == null) {

                this.model.save(data, {wait: true,
                    success: function (model, resp) {
                        // complete proccess
                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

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

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop =  $.extend({}, _this.configAlert, config);

                        //complete proccess
                        if( resp.success !== undefined ){
                            if( resp.success ){
                                window.Misc.showAlertBox( confCrop );
                                setTimeout(function() {
                                    window.location.reload();
                                }, 1000);
                            }else{
                                window.Misc.showAlertBox( confCrop );
                            }
                        }

                    }
                });
            } else {
                // Si estás editando, usa el método save con el método PUT
        this.model.save(data, {wait: true, patch: true,
            success: function (model, resp) {
                // complete proccess
                window.Misc.removeSpinner({
                    'wrap': _this.$el,
                    'direct': false
                });

                _this.$el.modal().off();
                _this.$el.modal('hide');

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

                var config = {
                    'text': text,
                    'type': type
                }
                confCrop =  $.extend({}, _this.configAlert, config);

                //complete proccess
                if( resp.success !== undefined ){
                    if( resp.success ){
                        window.Misc.showAlertBox( confCrop );
                        setTimeout(function() {
                            window.location.reload();
                        }, 1000);
                    }else{
                        window.Misc.showAlertBox( confCrop );
                    }
                }
            }
        });
            }
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);
