/**
* Class FormPageView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormPageView = Backbone.View.extend({
        tagName: 'section',
        templatePage: _.template( ( $('#add-item-page-tpl').html()  || '' ) ),
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        events: {
            'click .add-group': 'onModal'
        },
        parameters: {
            page: 1,
			dataFilter: {},
            codigo_encuesta: ''
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

            // Instance new collection
            this.formQuestionGroupList = new app.FormQuestionGroupsList();

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
			this.listenTo( this.formQuestionGroupList, 'add', this.onAddGroups );
        },

        render: function () {

            var attributes = {};
			attributes['page'] = this.parameters.page;

			this.$el.html( this.templatePage(attributes) );
            this.$('.add-actions-container').html( this.templateActions() );

            this.referenceViews();

			return this;
        },

        referenceViews: function () {
            this.$wrapperGroups = this.$('#continer-group');
        },

        onAddGroups: function (group) {
            var view = new app.FormGroupView({
				model: group
			});

            this.$wrapperGroups.append( view.render().el );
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

        // Open modal view
        onModal: function (e) {
            e.preventDefault();
            e.stopPropagation();

            // Intance new model
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();

            this.listenToOnce( this.formQuestionGroupModel, 'change:codigo_encuesta', function (model) {
                this.formQuestionGroupList.add(model);
            });

            this.modalFormVersion = new app.FormWindow({
                model: this.formQuestionGroupModel,
                parameters: {
                    template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.parameters.codigo_encuesta,
                        pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta')
                    },
                    title: 'Agregar grupo'
                }
            });

            this.modalFormVersion.render();

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "nombre_grupo_pregunta_encuesta",
                minHeight: 50,
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('title-question-group'));

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "desc_grupo_pregunta_encuesta",
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('description-question-group'));
        }
    });

})(jQuery, this, this.document);
