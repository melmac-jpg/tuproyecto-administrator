/**
* Class FormCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormCreateEditView = Backbone.View.extend({
        el: '#form-content',
        formVersionsTpl: _.template( $('#form-versions-tpl').html() || '' ),
        formPaginationTypeTpl: _.template( $('#form-questions-edit-tpl').html() || '' ),
        formPaginationTpl: _.template( $('#form-pagination-tpl').html() || '' ),
        events: {
            'submit #form-survey': 'addSurvey',
            'click .round-button': 'onModal',
            'mouseenter .tp_popover': 'onPopoverShow',
            'mouseleave .tp_popover': 'onPopoverHide',
            'change #tipo_paginacion_encuesta': 'onChangePaginationType',
            'change #codigo_version_encuesta': 'onChangeFormVersion'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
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

            // reference to elements
            this.$contentx = this.$('.content-x');
            this.$formCreate = this.$('#form-survey');
            this.$wrapperImgToCrop = this.$('#wrap-article-uploader-tocrop');
            this.paginationType = this.$('#pagination-type');
            this.formVersionsContent = this.$('#form-versions-content');
            this.$paginationForm = this.$('#pagination-form');

            // Intance new model
            this.formVersionModel = new app.FormVersionModel();

            //Instance new collection
            this.formVersionsList = new app.FormVersionsList();
            this.formQuestionsList = new app.FormQuestionsList();

            // Events Listener
            this.listenTo( this.formVersionModel, "change", this.referenceViews );
            this.listenTo( this.model, 'change:codigo_encuesta', this.referenceViews );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            //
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

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        referenceElements: function () {
            this.$formQuestions = this.$('#form-questions');
            this.$wrapperPage = this.$('#content-questions');
        },

        /**
        * reference to views
        */
        referenceViews: function (versions) {
            var data = {},
                attributes = {};

            if(this.model.get('versions').length) {
                this.formVersionsList.reset(this.model.get('versions'));
            }

            attributes = this.model.toJSON();
            data.versions = this.formVersionsList.toJSON();

            this.formVersionsContent.html( this.formVersionsTpl(data) );
            this.paginationType.html( this.formPaginationTypeTpl(attributes) );

            // var data = {
            //     version: $('#codigo_version_encuesta').find('option:selected').val(),
            //     codigo_encuesta: this.model.get('codigo_encuesta'),
            // };

            // Init val pagination type
            this.onPaginationType( this.model.get('tipo_paginacion_encuesta') );

            // this.onRenderListEdit( data );

        },

        onChangeFormVersion: function (e) {
            e.preventDefault();

            var optionFormVersion = $(e.target).find('option:selected').val(),
                codigo_encuesta = this.model.get('codigo_encuesta'),
                data = {
                    codigo_encuesta: codigo_encuesta,
                    version: optionFormVersion
                };

            // this.onRenderListEdit( data );
        },

        // onRenderListEdit: function (data) {
        //     var view = '';
        //
        //     if( data.version == this.model.get('codigo_version_encuesta') ){
        //         view = new app.FormQuestionsListEditView({
        //             collection: this.formQuestionsList,
        //             parameters: {
        //                 dataFilter: {
        //                     formulario: data.codigo_encuesta,
        //                     version: data.version
        //                 }
        //             }
        //         });
        //     }else{
        //         view = new app.FormQuestionsListView({
        //             collection: this.formQuestionsList,
        //             parameters: {
        //                 dataFilter: {
        //                     formulario: data.codigo_encuesta,
        //                     version: data.version
        //                 }
        //             }
        //         });
        //     }
        //     view.trigger('getdata', {formulario: data.codigo_encuesta, version: data.version});
        //
        // },

        // Change pagination type
        onChangePaginationType: function (e) {
            e.preventDefault();

            var optionChange = $(e.target).find('option:selected').val();
            this.onPaginationType( optionChange );
        },

        // Get pagination type
        onPaginationType: function (pageType) {
            if(pageType == window._tp.getFormPaginationType['questions']){
                this.$paginationForm.html( this.formPaginationTpl() );
                // solo por pruebas
                // this.onAddPage();
                // this.onPages();
            }else{
                this.$paginationForm.html('');
                this.$('#paginacion_encuesta').val('');
                this.referenceElements();
                this.onPages();
                // this.onAddPage();
            }
        },

        // Get pages and groups from collection
        onPages: function () {
            // var questionGroups = new app.FormQuestionGroupsList();
            var pages = _.groupBy(this.model.get('agrupaciones'), function(page){ return page.pagina_grupo_pregunta; });
            var view = new app.FormPageListView({
                el: this.$wrapperPage,
                model: this.model,
                parameters: {
                    pages: pages,
                    data: {
                        // questions: this.model.get('preguntas'),
                        // page: page.get('pagina_grupo_pregunta'),
                        // codigo_encuesta: this.model.get('codigo_encuesta'),
                        version: $('#codigo_version_encuesta').find('option:selected').val()
                    }
                }
            });
            view.render();

            // if(!validation.add){
            //     questionGroups.reset(groups);
            // }
            // var data = '',
            //     _this = this,
            //     validation = {add: false},
            //     pageModel = Backbone.Model.extend({ idAttribute: 'pagina_grupo_pregunta' }),
            //     pages = _.groupBy(this.model.get('agrupaciones'), function(page){ return page.pagina_grupo_pregunta; });
            //
            // _.each(pages, function(groups, page){
            //     model = new pageModel({pagina_grupo_pregunta: page});
            //     _this.onOnePage(model, _.sortBy(groups, 'codigo_grupo_pregunta_encuesta'), validation);
            //     _this.pageList.add({ pagina_grupo_pregunta: page }, {silent: true});
            // });

            // _.each(this.model.get('agrupaciones'), function(data){
            //     model = new pageModel({pagina_grupo_pregunta: data.pagina_grupo_pregunta});
            //     _this.onOnePage(model, data, validation);
            //     _this.pageList.add({ pagina_grupo_pregunta: data.pagina_grupo_pregunta }, {silent: true});
            // });
        },

        // Travel data for create view of pages
        onOnePage: function (page, groups, validation) {
            // var questionGroups = new app.FormQuestionGroupsList(),
            //     view = new app.FormPageListView({
            //         model: page,
            //         collection: questionGroups,
            //         parameters: {
            //             data: {
            //                 questions: this.model.get('preguntas'),
            //                 page: page.get('pagina_grupo_pregunta'),
            //                 codigo_encuesta: this.model.get('codigo_encuesta'),
            //                 version: $('#codigo_version_encuesta').find('option:selected').val()
            //             }
            //         }
            //     });
            //
            // this.$wrapperPage.append( view.render().el );
            //
            // if(!validation.add){
            //     questionGroups.reset(groups);
            // }
        },

        // Add one to one pages
        // onAddPage: function () {
        //
        //     var page = 0,
        //         listPage = 0,
        //         last = _.last(this.pageList.pluck('pagina_grupo_pregunta'));
        //
        //     if(!_.isUndefined(last)){
        //         listPage = last;
        //     }
        //
        //     page = parseInt(listPage) + 1;
        //
        //     this.pageList.add({ pagina_grupo_pregunta: page });
        // },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$contentx );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$contentx,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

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
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);
                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('formulario.edit',{formulario: this.model.get('codigo_encuesta')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /*
         * Add survey
        */
        addSurvey: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true} );
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-survey'),
				imgCrop: this.$('#img-form-tocrop'),
				previewImg: this.$('#form-preview-tocrop'),
				uploaderImg: this.$('#uploader-form-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
					maxWidthImg : 780 * 4,
					maxHeightImg : 520 * 4,
					minWidthImg : 780,
					minHeightImg : 520
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-form')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {
							if( resp.success ){
								_this.model.set('imagen_encuesta', resp.file_path);
                                _this.$('[name="imagen_encuesta"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                messages: window._tp.messages,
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
		},

        // Open modal view
        onModal: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalFormVersion = new app.FormWindow({
                model: this.formVersionModel,
                parameters: {
                    template: _.template( ($('#form-modal-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta')
                    },
                    title: 'Agregar versión'
                }
            });

            this.modalFormVersion.render();
        },

        // Show popover
        onPopoverShow: function (e) {
            e.preventDefault();
            var template = $(e.target).attr('data-template'),
                title = $(e.target).attr('data-title'),
                tpl = _.template( ( $(template).html() ) ),
                popOver = $(e.target).popover({
                    html: true,
                    trigger: 'manual',
                    animation: true,
                    title: title,
                    content: tpl,
                    template: '<div class="popover" role="tooltip"><div class="arrow"></div><h3 class="popover-title"></h3><div class="popover-content"></div></div>'
                });

            popOver.popover("show");

            $(".popover").on("mouseleave", function () {
                popOver.popover('hide');
            });
        },

        // Hide popover
        onPopoverHide: function (e) {
            e.preventDefault();
            setTimeout(function () {
                if (!$(".popover:hover").length) {
                    $(e.target).popover("hide");
                }
            }, 100);
        }
    });
})(jQuery, this, this.document);
