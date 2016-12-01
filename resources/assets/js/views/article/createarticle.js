/**
* Class ArticleCreateView extends of Backbone View
* @author TuProyecto || Desarrollador: @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleCreateView = Backbone.View.extend({

        el: '#articles-content',
        template: _.template( ($('#create-article-tpl').html() || '') ),
        events: {
        	'submit #form-mentor-profile': 'onStore'
        },
        parameters: {
           //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                _.extend(this.parameters, opts.parameters);

            //Init Attribute

            this.configAlert = {
                'wrapper': this.$el,
                'closeTime': 6000,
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
            this.listenTo( this.model, 'change' , this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {},
            _this = this;

            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.wysiwygView = this.$('#wysiwygView-text');

            this.wysiwyg = new app.WysiwygView({
                el: this.wysiwygView,
                model: this.model,
                parameters: {
                    // 
                }
            });

            Dropzone.options.myDropzone = {
                autoProcessQueue: false,
                uploadMultiple: false,
                maxFilezise: 10,
                maxFiles: 2,
                
                init: function() {
                    var submitBtn = document.querySelector("#submit");
                    myDropzone = this;
                    
                    submitBtn.addEventListener("click", function(e){
                        e.preventDefault();
                        e.stopPropagation();
                        myDropzone.processQueue();
                    });
                    this.on("addedfile", function(file) {
                        alert("file entro");
                    });
                    
                    this.on("complete", function(file) {
                        console.log( 'complete' );
                        myDropzone.removeFile(file);
                    });

                    this.on("success", 
                        myDropzone.processQueue.bind(myDropzone)
                    );
                }
            }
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

            // trigger libraries
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger(); 

            if( typeof(window.initComponent.wysiwygTrigger) == 'function')
                window.initComponent.wysiwygTrigger();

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

            // response success or error
            var text = resp.success ? '' : resp.errors,
                type = resp.success ? 'success' : 'alert';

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
            };
            _.extend( this.configAlert, config );

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false,
                'callback': (function (conf, re, _this) {
                    return function () {
                        if(re.success != undefined) {
                            if( re.success ){
                                // Redirect to Content Questions Mentoring
                                url = document.url + Route.route('mentoria.mentores.show', {'mentores': _this.model.get('nickname_usuario')});
                                    return window.Misc.redirect(url);
                            }else{
                                window.Misc.showAlertBox( conf );
                            }
                        }
                    }
                })(this.configAlert, resp, this)
            });
        },

        onStore: function (e) {

            e.preventDefault();
            var data = window.Misc.formToJson( e.target );
            this.mentorModel.save( data, {patch: true, wait: true} );
        }

   });

})(jQuery, this, this.document);
