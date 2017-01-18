/**
* Class AssignmentDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentDetailView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#assigment-detail-tpl').html() || '') ),
        events: {
            'click .add-jury': 'onAddJury',
            'click .search-jury': 'onValidateEmail'
        },
        parameters: {
            dataFilter: {},  
            tab: 'general'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.assignmentList = new app.AssignmentList();

            //Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 15000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            // this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$wrapperJury = this.$('#assignment-list-jury');

            this.referenceViews();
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
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger(); 

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            // instance of jury assignment view
            this.assignmentJuryListView = new app.AssignmentJuryListView({
                el: this.$wrapperJury,
                collection: this.assignmentList,
                parameters: {
                    //
                }
            });

            this.assignmentJuryListView.render();
            this.assignmentList.fetch({ data:{'register':this.model.get('codigo_registro_fase_usuario')}, reset:true });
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
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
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
                
                if( respState ){
                    _this.$('#nombre_usuario').val( resp.labelname +' '+resp.labellastname);
                    _this.$('#codigo_usuario').val(resp.codigo_usuario);

                }else{
                    _this.$('#nombre_usuario').val('');
                    _this.$('#codigo_usuario').val('');
                }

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
        },

        /**
        * update project fields
        */
        onAddJury: function (e) {

            e.preventDefault();
            var data = {};
            data.codigo_registro_fase_usuario = this.model.get('codigo_registro_fase_usuario');
            data.codigo_usuario = this.$('#codigo_usuario').val();

            if( _.isUndefined(this.assignmentList.findWhere( {'codigo_usuario': parseInt(data['codigo_usuario']) } )) ){

                this.assignmentList.create(data, {patch:true, wait:true});
                // this.$formEdit.find(':submit').addClass('disabled'); 

                return;
            }

            // this.clearForm( this.$formEdit );
        }
   });

})(jQuery, this, this.document);
