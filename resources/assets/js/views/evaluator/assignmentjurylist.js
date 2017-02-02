/**
* Class AssignmentJuryListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentJuryListView = Backbone.View.extend({

        tagName: 'ul',
        events: {
            'submit #form-assignment-list-jury': 'onAddJury'
        },
        parameters: {
            data: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( _.isObject(opts.parameters) ){ 
                _.extend(this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            // this.listenTo( this.collection, 'store', this.storeOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

             // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function(){

            var attributes = {},
            _this = this;

            // initialize reference
            this.$noResults = this.$('.no-results-filter');
            this.$formEdit = this.$('#form-assignment-list-jury');
            
            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger(); 

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * Render view comment by model
        * @param Object AssignmentModel Model instance
        */
        addOne: function (AssignmentModel) {
            var view = new app.AssignmentJuryItemView({
                model: AssignmentModel,
                parameters: {
                  // 
                }
            });
            
            this.$el.find('tbody').append( view.render().el );

            this.ready();
        },

        /**
        * Render all view jury of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            // window.Misc.setSpinner( this.$('table') );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            window.Misc.removeSpinner({
                'wrap': this.$('table'),
                'direct': false
            });

            if( this.$formEdit ){
                this.clearForm( this.$formEdit );
            }
        },

        /**
        * store project fields
        */
        onAddJury: function (e) {

            e.preventDefault();
            var data = window.Misc.formToJson( this.$formEdit );

            var _this = this;

            data.codigo_registro_fase_usuario = this.parameters['codigo_registro_fase_usuario'];
            this.collection.create(data, {patch:true, wait:true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': this.$el,
                        'direct': false
                    });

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
                            _this.clearForm( _this.$formEdit );
                        }
                    }
                }
            });
        },

        /**
        * clean form
        * @param Object | jQuery $formReset
        */
        clearForm: function ($formReset) {

            $formReset[0].reset();
        },

        /**
        * validate email
        */
        onValidateEmail: function (e) {

            var _this = this,
                email = (e !== undefined && e.type != 'opened' && $(e.currentTarget).length) ? 
                            $(e.currentTarget).val() : 
                                (!this.$fldEmail.length && e !== undefined ) ? 
                                        this.$('#email').val() : this.$fldEmail.val(),
                sendData = {
                    'email': this.$('#email').val()
                };

            this.validateEmail(sendData, function (respState, respAlert, resp) {

                window.Misc.removeSpinner({ 
                    'wrap': _this.$formEdit,
                    'direct': true
                });

            });
        },

        /**
        * validate E-mail of the team project
        * @param String email
        * @return Array | [Boolean, Object]
        */
        validateEmail: function (sendData, callback) {

            var _this = this,
                respReturn = true,
                configAlert = this.configAlert,
                _data = {
                    'email': ''
                };

            if( _.isObject(sendData) )
                _.extend(_data, sendData);


            if( window.Misc.isEmail(_data['email']) ) {

                window.Misc.setSpinner( _this.$formEdit);
                $.get(document.url + Route.route('usuario.valid.email'), _data, function (resp) {

                    if( resp.success !== undefined ){

                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ? 
                                   (resp.message !== undefined ? resp.message : '')
                                   : resp.errors;

                        if( _.isObject(resp.errors) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                 listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }
                        
                        var conf = {
                            'text': text,
                            'type': type
                        };

                        _.extend(configAlert, conf);

                        if (!resp.success) {

                            respReturn = false;

                        }
                    }

                    if( typeof callback == 'function' ){
                        callback.call(null, respReturn, configAlert, resp);
                    }
                });
            }
        }
   });

})(jQuery, this, this.document);





