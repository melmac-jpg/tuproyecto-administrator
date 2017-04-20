/**
* Class ProgramDocumenterView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramDocumenterView = Backbone.View.extend({

        el: '#programs-content',
        template: _.template( ($('#program-documenter-tpl').html() || '') ),
        events: {
            'submit #form-documenter': 'onStore',
            'click .valid-checkbox': 'onValidCheck'
        },
        parameters: {
            dataFilter: {}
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
            this.categoryProductsList = new app.CategoryProductsList();
            this.resultEvaluationList = new app.ResultEvaluationList();
            this.voucherModel = new app.VoucherModel();
            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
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
            this.$wrapperCategory = this.$('#categories-list-product');
            this.$wrapperResult = this.$('#result-list-evaluation');
            this.$uploaderFile = this.$('#attach-file-program-documenter');

            // overwrite model id attribute
            if( this.model.changed.codigo_registro_fase_usuario !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_registro_fase_usuario';
                this.model.set({'codigo_registro_fase_usuario': this.model.get('codigo_registro_fase_usuario')}, {'silent':true});
            }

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
            this.onValidCheck();
            this.renderUploaderFile();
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

            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            // instance of Category product view
            this.categoryProductListView = new app.CategoryProductListView({
                el: this.$wrapperCategory,
                collection: this.categoryProductsList,
                parameters: {
                    //
                }
            });

            this.categoryProductListView.render();
            this.categoryProductsList.fetch({ data:{'register':this.model.get('codigo_registro_fase_usuario')}, reset:true });

            // instance of participant program view
            this.resultEvaluationListView = new app.ResultEvaluationListView({
                el: this.$wrapperResult,
                collection: this.resultEvaluationList,
                parameters: {
                    //
                }
            });

            this.resultEvaluationListView.render();
            this.resultEvaluationList.fetch({ data:{'evaluation':this.model.get('codigo_evaluacion_emprendimiento'), 'register':this.model.get('codigo_registro_fase_usuario')}, reset:true });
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
        * Store
        */
        onStore: function (e) {
            e.preventDefault();
            var data = window.Misc.formToJson( e.target )
            data.codigo_registro_fase_usuario = this.model.get('codigo_registro_fase_usuario');
            this.model.save( data, {patch: true, wait: true} );
        },

        onValidCheck: function () {

            $('input[type=checkbox]').on('change', function (e) {
                if ($('input[type=checkbox]:checked').length > 3) {
                    $(this).prop('checked', false);
                }
            });

        },

        // ==============================================
		//           start attachment uploader
		// ==============================================
		/**
		* render files uploader
		*/
		renderUploaderFile: function () {
			var _this = this;
			this.$uploaderFile.fineUploader({
				debug: false,
				template: 'qq-attachments-template',
				// session: {
				// 	endpoint: window.Misc.urlFull(Route.route('adjunto.encuesta.index')),
				// 	params: {
				// 		'codigo_encuesta': this.parameters['codigo_encuesta'],
				// 		'codigo_pregunta_encuesta': _this.model.get('codigo_pregunta_encuesta')
				// 	},
				// 	refreshOnRequest: false
				// },
				request: {
					inputName: 'file',
					endpoint: window.Misc.urlFull(Route.route('adjunto.documentador.index')),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content'),
                        'codigo_registro_fase_usuario': this.model.get('codigo_registro_fase_usuario')
					}
				},
				// deleteFile: {
				// 	enabled: false,
				// 	endpoint: window.Misc.urlFull(Route.route('adjunto.encuesta.index')),
				// 	customHeaders: {
				// 		'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
				// 		'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
				// 	},
				// 	params: {
				// 		'_token': $('meta[name="csrf-token"]').attr('content'),
				// 		'codigo_encuesta': this.parameters['codigo_encuesta'],
				// 		'codigo_pregunta_encuesta': _this.model.get('codigo_pregunta_encuesta')
				// 	},
				// 	forceConfirm: true
				// },
				// form: {
				//     element: 'form-survey-base',
				//     interceptSubmit: false
				// },
				thumbnails: {
					placeholders: {
						waitingPath: window.Misc.urlFull('img/waiting-generic.png'),
						notAvailablePath: window.Misc.urlFull('img/not_available-generic.png')
					}
				},
				autoUpload: true,
				multiple: false,
				validation: {
					allowedExtensions: ['pdf'],
					itemLimit: 0,
					stopOnFirstInvalidFile: false,
					sizeLimit: (8 * 1024) * 1024 // 8 MB = (8 * 1024) * 1024 bytes
				},
				// Events handlers
				callbacks: {
					// onSubmitted: _this.onReadyFile,
					// onComplete: _this.onCompleteLoadFile,
					// onSessionRequestComplete: _this.onCompleteFetchFiles
                    // onStatusChange: function (id, oldStatus, newStatus) {
                    //
                    //     if(newStatus == qq.status['UPLOAD_SUCCESSFUL']) {
                    //
                    //         if( _this.parameters.tab == 'compras') {
                    //             $element.find('.qq-upload-button-selector').addClass('qq-hide');
                    //             $element.find('.qq-download-button')
                    //                     .removeClass('qq-hide')
                    //                     .attr('href', dataDeliverable.direccion_adjunto);
                    //         }
                    //
                    //         $element.find('.qq-attachment-required').val(dataDeliverable.direccion_adjunto);
                    //         window.setTimeout(function () {
                    //             var $itemFile = $element.fineUploader('getItemByFileId', id);
                    //             _this.itemWasLoaded( $itemFile, dataDeliverable );
                    //         }, 500);
                    //     }
                    // }
				},
				dragAndDrop: {
					extraDropzones: []
				},
				showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		}
   });

})(jQuery, this, this.document);
