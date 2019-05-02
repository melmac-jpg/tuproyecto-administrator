/**
* Class FormPageItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormPageItemView = Backbone.View.extend({
        tagName: 'section',
        template: _.template( ($('#container-pages-tpl').html() || '') ),
        templateActions: _.template( ($('#actions-question-tpl').html() || '') ),
        templateBtnContentPages: _.template( ( $('#container-btn-pages-tpl').html()  || '' ) ),
        events: {
            'click .remove-page': 'onRemovePage',
            // 'click .add-group': 'onAddGroup'
        },
        parameters: {
            data: {},
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            // Intance new model
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();

            // Init collection
            this.formQuestionGroupList = new app.FormQuestionGroupsList();

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
        },

        render: function () {
            var attributes = {};
			attributes.pagina_grupo_pregunta = this.model.get('pagina_grupo_pregunta');
            attributes.editable = this.parameters.editable;

			this.$el.html( this.template(attributes) );

            if(this.parameters.editable){
                this.$('.add-actions-container').html( this.templateActions(attributes) );
                this.$('.add-page-question-container').html( this.templateBtnContentPages() );
            }else{
                this.$('.add-page-question-container').remove();
            }

            // reference to elements
            this.$wrapperGroups = this.$('.container-group');
            this.renderGroupList();

			return this;
        },

        // Init view Group list
        renderGroupList: function () {
            var view = new app.FormGroupView({
                el: this.$wrapperGroups,
                model: this.model,
                collection: this.formQuestionGroupList,
                parameters: _.extend({}, this.parameters)
			});
            view.render();
            this.formQuestionGroupList.reset(this.model.get('agrupaciones'));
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

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        // Remove page
        onRemovePage: function (e) {
            e.preventDefault();

            var page = $(e.currentTarget).attr('data-value'),
                groups = this.formQuestionGroupList.filter({pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta')});

            if( groups.length == 0 ){
                this.$el.remove();
                this.collection.remove(this.model, {silent: true});
            }else{
                var config = {
                    'text': 'No se puede eliminar la página porque contiene uno o más grupos',
                    'type': 'alert'
                }
                confCrop =  _.extend({}, this.configAlert, config);

                window.Misc.showAlertBox( confCrop );
            }
        },

        onAddGroup: function (e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('formpageitem onAddGroup model', this.model.toJSON());
            console.log('formpageitem onAddGroup collection', this.collection.toJSON());
            this.parameters.view.trigger('create', this.formQuestionGroupModel, this.formQuestionGroupList, {pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta')});
        },

        // Open modal view
        // onAddGroup: function (e) {
        //     e.preventDefault();
        //     e.stopPropagation();
        //
        //     // Init model
        //     this.formQuestionGroupModel = new app.FormQuestionGroupModel();
        //
        //     this.listenToOnce( this.formQuestionGroupModel, 'change:pagina_grupo_pregunta', function (model) {
        //         this.formQuestionGroup.add(model);
        //     });
        //
        //     this.modalFormGroup = new app.FormWindow({
        //         model: this.formQuestionGroupModel,
        //         collection: this.formQuestionGroup,
        //         parameters: {
        //             template: _.template( ($('#form-modal-group-tpl').html() || '') ),
        //             data: _.extend({}, this.parameters.data, { pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta')}),
        //             title: 'Agregar grupo'
        //         }
        //     });
        //
        //     this.modalFormGroup.render();
        // }
    });

})(jQuery, this, this.document);
